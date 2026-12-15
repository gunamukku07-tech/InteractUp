import * as THREE from 'three';
import type { StudioMaterialSet } from './SceneMaterials';

export interface InteractiveTarget {
  object: THREE.Object3D;
  label: string;
  basePosition: THREE.Vector3;
  baseScale: number;
}

export interface OrbiterItem {
  object: THREE.Object3D;
  radius: number;
  speed: number;
  phase: number;
  yAmp: number;
  tilt: number;
}

export interface SectionComposition {
  root: THREE.Group;
  heroObject: THREE.Object3D;
  interactiveTargets: InteractiveTarget[];
  orbiters: OrbiterItem[];
  geometries: THREE.BufferGeometry[];
  updateCustom?: (t: number, scroll: number, hoveredLabel: string | null) => void;
}

export function buildSectionComposition(
  variant: string,
  mats: StudioMaterialSet,
  isMobile: boolean
): SectionComposition {
  const root = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const interactiveTargets: InteractiveTarget[] = [];
  const orbiters: OrbiterItem[] = [];
  let heroObject: THREE.Object3D = root;
  let updateCustom: SectionComposition['updateCustom'];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };

  const addInteractive = (object: THREE.Object3D, label: string) => {
    interactiveTargets.push({
      object,
      label,
      basePosition: object.position.clone(),
      baseScale: object.scale.x,
    });
  };

  if (variant === 'immersion') {
    // IMMERSION — INTERACTIVE INNOVATION WORKSPACE
    const workspace = new THREE.Group();
    heroObject = workspace;
    root.add(workspace);

    // Circular studio platform
    const platform = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(1.75, 1.85, 0.14, isMobile ? 24 : 44)),
      mats.cream
    );
    platform.position.y = -0.82;
    workspace.add(platform);

    // Central floating workstation / laptop
    const laptop = new THREE.Group();
    const base = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.15, 0.08, 0.78)),
      mats.ink
    );
    const screen = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.12, 0.72, 0.06)),
      mats.violet
    );
    screen.position.set(0, 0.36, -0.36);
    screen.rotation.x = -0.22;
    const screenGlass = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(0.98, 0.58)),
      mats.lavender
    );
    screenGlass.position.set(0, 0.36, -0.325);
    screenGlass.rotation.x = -0.22;
    laptop.add(base, screen, screenGlass);
    laptop.position.set(0, -0.25, 0);
    workspace.add(laptop);
    addInteractive(laptop, 'Central Studio');

    // Module 1: AI Lab (Neural Cluster)
    const aiLab = new THREE.Group();
    aiLab.position.set(-1.35, 0.55, 0.35);
    const aiCore = new THREE.Mesh(
      trackGeo(new THREE.IcosahedronGeometry(0.28, 0)),
      mats.violet
    );
    const aiRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.42, 0.025, 10, 36)),
      mats.lime
    );
    aiRing.rotation.x = Math.PI / 2.5;
    aiLab.add(aiCore, aiRing);
    workspace.add(aiLab);
    addInteractive(aiLab, 'AI Lab Module');

    // Module 2: Product Design (Layered UI Canvas)
    const designMod = new THREE.Group();
    designMod.position.set(1.38, 0.52, 0.25);
    const panelBack = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.68, 0.48, 0.05)),
      mats.peach
    );
    const panelFront = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.46, 0.32, 0.05)),
      mats.glass
    );
    panelFront.position.set(0.14, 0.1, 0.12);
    designMod.add(panelBack, panelFront);
    workspace.add(designMod);
    addInteractive(designMod, 'Product Design');

    // Module 3: Prototype Studio (Assembling Blocks)
    const protoMod = new THREE.Group();
    protoMod.position.set(0, 1.05, -0.35);
    const b1 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 0.28, 0.28)), mats.sage);
    b1.position.set(-0.18, 0, 0);
    const b2 = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.22, 0)), mats.lime);
    b2.position.set(0.18, 0.06, 0);
    protoMod.add(b1, b2);
    workspace.add(protoMod);
    addInteractive(protoMod, 'Prototype Studio');

    updateCustom = (t, _scroll, hovered) => {
      aiLab.rotation.y = t * 0.65;
      designMod.rotation.y = Math.sin(t * 0.8) * 0.25;
      protoMod.rotation.y = -t * 0.5;
      if (hovered === 'Prototype Studio') {
        b1.position.x = -0.11;
        b2.position.x = 0.11;
      } else {
        b1.position.x = -0.18 + Math.sin(t * 1.4) * 0.04;
        b2.position.x = 0.18 - Math.sin(t * 1.4) * 0.04;
      }
    };
  } else if (variant === 'startup-launch') {
    // STARTUP LAUNCHPAD — SHINY VENTURE CORE & MILESTONE PODIUM
    const venture = new THREE.Group();
    heroObject = venture;
    root.add(venture);

    // Sculpted iridescent violet torus-knot core inside a crystal-gloss sphere
    const knotCore = new THREE.Mesh(
      trackGeo(new THREE.TorusKnotGeometry(0.34, 0.105, 140, 28, 2, 3)),
      mats.shinyViolet
    );
    knotCore.position.y = 0.28;
    venture.add(knotCore);
    addInteractive(knotCore, 'Venture Core');

    const glassAura = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.72, 36, 36)),
      mats.crystal
    );
    glassAura.position.y = 0.28;
    venture.add(glassAura);

    // Three mirror-chrome & champagne-gold gyroscopic halo rings
    const haloSpecs = [
      { radius: 0.92, tube: 0.024, tiltX: Math.PI / 2.2, tiltY: 0.4, mat: mats.chrome },
      { radius: 1.14, tube: 0.028, tiltX: Math.PI / 2.6, tiltY: -0.5, mat: mats.champagneGold },
      { radius: 1.34, tube: 0.02, tiltX: Math.PI / 1.75, tiltY: 0.25, mat: mats.shinyViolet },
    ];
    haloSpecs.forEach((cfg) => {
      const halo = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(cfg.radius, cfg.tube, 24, 96)),
        cfg.mat
      );
      halo.position.y = 0.28;
      halo.rotation.set(cfg.tiltX, cfg.tiltY, 0);
      venture.add(halo);
    });

    // Circular two-tier chrome & champagne-gold launch podium base
    const podiumBase = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(1.16, 1.24, 0.08, 56)),
      mats.chrome
    );
    podiumBase.position.y = -0.96;
    const podiumInlay = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.92, 0.92, 0.09, 56)),
      mats.shinyViolet
    );
    podiumInlay.position.y = -0.955;
    const podiumRim = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.2, 0.024, 20, 84)),
      mats.champagneGold
    );
    podiumRim.rotation.x = Math.PI / 2;
    podiumRim.position.y = -0.92;
    venture.add(podiumBase, podiumInlay, podiumRim);

    // Seven ascending glossy capsule traction pillars with jewel cap pearls
    const pillarMats = [
      mats.chrome,
      mats.shinyViolet,
      mats.champagneGold,
      mats.lime,
      mats.champagneGold,
      mats.shinyViolet,
      mats.chrome,
    ];
    for (let i = 0; i < 7; i++) {
      const angle = ((i - 3) / 3) * 0.95;
      const arcR = 0.88;
      const x = Math.sin(angle) * arcR;
      const z = Math.cos(angle) * arcR * 0.55 - 0.1;
      const bodyLen = 0.12 + (3 - Math.abs(i - 3)) * 0.14;

      const pillarGroup = new THREE.Group();
      const cap = new THREE.Mesh(
        trackGeo(new THREE.CapsuleGeometry(0.068, bodyLen, 12, 24)),
        pillarMats[i]
      );
      const topBead = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.052, 20, 20)),
        i === 3 ? mats.champagneGold : mats.chrome
      );
      topBead.position.y = bodyLen / 2 + 0.11;
      pillarGroup.add(cap, topBead);
      pillarGroup.position.set(x, -0.88 + bodyLen / 2, z);
      venture.add(pillarGroup);
      addInteractive(pillarGroup, `Launch Stage ${i + 1}`);
    }

    // Four independent orbiting venture pearls
    const orbSpecs = [
      { radius: 1.05, speed: 0.72, phase: 0.3, yAmp: 0.32, size: 0.095, mat: mats.champagneGold, label: 'MVP Testing' },
      { radius: 1.28, speed: -0.52, phase: 2.1, yAmp: 0.38, size: 0.085, mat: mats.chrome, label: 'Co-Founder Match' },
      { radius: 1.18, speed: 0.44, phase: 4.2, yAmp: 0.25, size: 0.08, mat: mats.shinyViolet, label: 'Pitch Deck' },
      { radius: 0.95, speed: -0.85, phase: 5.4, yAmp: 0.22, size: 0.07, mat: mats.lime, label: 'Demo Day' },
    ];
    orbSpecs.forEach((o) => {
      const pearl = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(o.size, 24, 24)),
        o.mat
      );
      pearl.position.set(Math.cos(o.phase) * o.radius, 0.28, Math.sin(o.phase) * o.radius);
      root.add(pearl);
      orbiters.push({ object: pearl, radius: o.radius, speed: o.speed, phase: o.phase, yAmp: o.yAmp, tilt: 0.2 });
      addInteractive(pearl, o.label);
    });
  } else if (variant === 'national-core-committee') {
    // NATIONAL CORE COMMITTEE — LEADERSHIP CONSTELLATION
    const constellation = new THREE.Group();
    heroObject = constellation;
    root.add(constellation);

    const core = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.4, 28, 28)), mats.violet);
    constellation.add(core);
    addInteractive(core, 'Council Core');

    const positions = [
      [-1.35, 0.65, 0.25],
      [1.35, 0.55, -0.2],
      [-1.05, -0.82, -0.35],
      [1.1, -0.78, 0.35],
      [0, 1.3, -0.25],
      [0, -1.25, 0.2],
    ];
    const nodeMats = [mats.peach, mats.sage, mats.lavender, mats.lime, mats.peach, mats.sage];
    positions.forEach(([x, y, z], i) => {
      const node = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.21, 22, 22)), nodeMats[i]);
      node.position.set(x, y, z);
      constellation.add(node);
      addInteractive(node, `Chapter Node ${i + 1}`);
      const line = new THREE.Line(
        trackGeo(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(x, y, z)])),
        mats.line
      );
      constellation.add(line);
    });

    const halo = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.7, 0.024, 12, 64)), mats.violet);
    halo.rotation.x = Math.PI / 2.6;
    constellation.add(halo);
  } else if (variant === 'mind-nutrients') {
    // MIND NUTRIENTS — KNOWLEDGE UNIVERSE
    const universe = new THREE.Group();
    heroObject = universe;
    root.add(universe);

    const crystal = new THREE.Mesh(trackGeo(new THREE.IcosahedronGeometry(0.75, 0)), mats.lavender);
    const glassPanel = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.35, 0.85, 0.06)), mats.glass);
    glassPanel.rotation.y = 0.45;
    glassPanel.position.z = 0.55;
    universe.add(crystal, glassPanel);
    addInteractive(crystal, 'Knowledge Core');
    addInteractive(glassPanel, 'Mental Model');

    const ring = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.48, 0.028, 12, 56)), mats.sage);
    ring.rotation.x = Math.PI / 2.2;
    universe.add(ring);

    [mats.sage, mats.violet, mats.peach, mats.lime].forEach((m, i) => {
      const orb = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.15, 18, 18)), m);
      universe.add(orb);
      orbiters.push({ object: orb, radius: 1.48, speed: 0.55 + i * 0.12, phase: i * 1.57, yAmp: 0.42, tilt: 0.28 });
    });
  } else if (variant === 'circle-matches') {
    // CIRCLE MATCHES — INTERCONNECTED HUMAN NETWORK
    const net = new THREE.Group();
    heroObject = net;
    root.add(net);

    const r1 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.2, 0.032, 14, 60)), mats.violet);
    r1.rotation.set(Math.PI / 3, 0.35, 0);
    const r2 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.2, 0.032, 14, 60)), mats.peach);
    r2.rotation.set(-Math.PI / 3, -0.35, 0);
    net.add(r1, r2);

    const peerA = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.32, 24, 24)), mats.sage);
    peerA.position.set(-0.72, 0.14, 0.22);
    const peerB = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.32, 24, 24)), mats.violet);
    peerB.position.set(0.72, -0.14, -0.22);
    const peerC = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.24, 22, 22)), mats.lime);
    peerC.position.set(0, 0.78, 0.1);
    net.add(peerA, peerB, peerC);
    addInteractive(peerA, 'Peer Circle A');
    addInteractive(peerB, 'Peer Circle B');
    addInteractive(peerC, 'Shared Match');

    const link = new THREE.Line(
      trackGeo(new THREE.BufferGeometry().setFromPoints([peerA.position, peerC.position, peerB.position])),
      mats.line
    );
    net.add(link);
  } else if (variant === 'streak-arena') {
    // STREAK ARENA — SCULPTED 3D STREAK FLAME & ARENA PODIUM
    const arena = new THREE.Group();
    heroObject = arena;
    root.add(arena);

    // Classic asymmetric S-curved flame silhouette via Bezier Shape + smooth rounded bevels
    const buildFlameGeo = (scale: number, depth: number, bevel: number) => {
      const s = new THREE.Shape();
      s.moveTo(0, -0.58 * scale);
      s.bezierCurveTo(
        0.48 * scale,
        -0.58 * scale,
        0.64 * scale,
        -0.12 * scale,
        0.36 * scale,
        0.3 * scale
      );
      s.bezierCurveTo(
        0.22 * scale,
        0.52 * scale,
        0.16 * scale,
        0.74 * scale,
        0.04 * scale,
        0.96 * scale
      );
      s.bezierCurveTo(
        -0.06 * scale,
        0.68 * scale,
        -0.14 * scale,
        0.54 * scale,
        -0.28 * scale,
        0.4 * scale
      );
      s.bezierCurveTo(
        -0.2 * scale,
        0.52 * scale,
        -0.2 * scale,
        0.66 * scale,
        -0.3 * scale,
        0.74 * scale
      );
      s.bezierCurveTo(
        -0.64 * scale,
        0.34 * scale,
        -0.56 * scale,
        -0.58 * scale,
        0,
        -0.58 * scale
      );

      const geo = new THREE.ExtrudeGeometry(s, {
        depth,
        bevelEnabled: true,
        bevelThickness: bevel,
        bevelSize: bevel * 0.85,
        bevelSegments: 12,
        curveSegments: 32,
      });
      geo.center();
      return trackGeo(geo);
    };

    // Main glossy amber-orange flame body
    const outerFlame = new THREE.Mesh(
      buildFlameGeo(1.0, 0.14, 0.14),
      mats.flameAmber
    );
    outerFlame.position.set(0, 0.14, 0);
    arena.add(outerFlame);
    addInteractive(outerFlame, 'Daily Streak Flame');

    // Radiant golden inner flame core (front & back relief for 360° depth)
    const innerFlameFront = new THREE.Mesh(
      buildFlameGeo(0.56, 0.1, 0.09),
      mats.flameGold
    );
    innerFlameFront.position.set(0.02, -0.04, 0.15);
    const innerFlameBack = new THREE.Mesh(
      buildFlameGeo(0.56, 0.1, 0.09),
      mats.flameGold
    );
    innerFlameBack.position.set(0.02, -0.04, -0.15);
    arena.add(innerFlameFront, innerFlameBack);
    addInteractive(innerFlameFront, 'Streak Heart');

    // Frosted crystal aura shell wrapping the flame
    const crystalShell = new THREE.Mesh(
      buildFlameGeo(1.16, 0.22, 0.18),
      mats.crystal
    );
    crystalShell.position.set(0, 0.14, 0);
    arena.add(crystalShell);

    // Two sleek angled orbital rings matching Startup Launch aesthetic
    const ring1 = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.06, 0.024, 20, 88)),
      mats.chrome
    );
    ring1.position.y = 0.14;
    ring1.rotation.set(Math.PI / 2.25, 0.35, 0);

    const ring2 = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.26, 0.022, 20, 88)),
      mats.champagneGold
    );
    ring2.position.y = 0.14;
    ring2.rotation.set(Math.PI / 2.55, -0.45, 0);
    arena.add(ring1, ring2);

    // Matching two-tier chrome & violet podium base with glowing ember rim
    const podiumBase = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(1.14, 1.22, 0.08, 56)),
      mats.chrome
    );
    podiumBase.position.y = -0.96;
    const podiumInlay = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.9, 0.9, 0.09, 56)),
      mats.shinyViolet
    );
    podiumInlay.position.y = -0.955;
    const podiumRim = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.18, 0.024, 20, 84)),
      mats.flameAmber
    );
    podiumRim.rotation.x = Math.PI / 2;
    podiumRim.position.y = -0.92;
    arena.add(podiumBase, podiumInlay, podiumRim);

    // Four floating jewel ember pearls orbiting the flame
    const emberSpecs = [
      { radius: 1.06, speed: 0.78, phase: 0.3, yAmp: 0.34, size: 0.085, mat: mats.flameGold, label: '7-Day Ember' },
      { radius: 1.26, speed: -0.58, phase: 2.0, yAmp: 0.4, size: 0.08, mat: mats.flameAmber, label: '30-Day Streak' },
      { radius: 0.95, speed: 0.65, phase: 3.8, yAmp: 0.28, size: 0.07, mat: mats.chrome, label: 'Focus Pod' },
      { radius: 1.18, speed: -0.48, phase: 5.1, yAmp: 0.3, size: 0.075, mat: mats.shinyViolet, label: 'Sunday Ship' },
    ];
    emberSpecs.forEach((e) => {
      const spark = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(e.size, 24, 24)),
        e.mat
      );
      spark.position.set(Math.cos(e.phase) * e.radius, 0.14, Math.sin(e.phase) * e.radius);
      root.add(spark);
      orbiters.push({ object: spark, radius: e.radius, speed: e.speed, phase: e.phase, yAmp: e.yAmp, tilt: 0.22 });
      addInteractive(spark, e.label);
    });
  } else if (variant === 'event-gallery' || variant === 'announcements') {
    // EVENT GALLERY / ANNOUNCEMENTS — FLOATING MEDIA & EDITORIAL FRAMES
    const gallery = new THREE.Group();
    heroObject = gallery;
    root.add(gallery);

    const centerFrame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.35, 0.92, 0.08)), mats.cream);
    const centerAccent = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.18, 0.74, 0.09)), mats.lavender);
    const centerGroup = new THREE.Group();
    centerGroup.add(centerFrame, centerAccent);
    gallery.add(centerGroup);
    addInteractive(centerGroup, 'Featured Card');

    const leftCard = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.75, 0.56, 0.06)), mats.peach);
    leftCard.position.set(-1.35, 0.35, -0.35);
    leftCard.rotation.y = 0.32;
    const rightCard = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.75, 0.56, 0.06)), mats.sage);
    rightCard.position.set(1.35, -0.25, -0.3);
    rightCard.rotation.y = -0.32;
    gallery.add(leftCard, rightCard);
    addInteractive(leftCard, 'Archive Frame');
    addInteractive(rightCard, 'Live Dispatch');
  } else if (variant === 'impact-brand') {
    // IMPACT & BRAND — CREATIVE IDENTITY COMPOSITION
    const brand = new THREE.Group();
    heroObject = brand;
    root.add(brand);

    const monolith = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.65, 1.35, 0.22)), mats.ink);
    const pill = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.24, 0.55, 8, 20)), mats.lime);
    pill.position.set(0.82, 0.22, 0.28);
    const sphere = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.32, 24, 24)), mats.violet);
    sphere.position.set(-0.82, -0.22, 0.28);
    brand.add(monolith, pill, sphere);
    addInteractive(monolith, 'Identity Core');
    addInteractive(pill, 'Growth Emblem');
    addInteractive(sphere, 'Brand Orbit');
  } else {
    // HOME LOUNGE — COMMUNITY UNIVERSE
    const universe = new THREE.Group();
    heroObject = universe;
    root.add(universe);

    const core = new THREE.Mesh(trackGeo(new THREE.DodecahedronGeometry(0.72, 0)), mats.violet);
    const ring = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.45, 0.032, 14, 60)), mats.peach);
    ring.rotation.x = Math.PI / 2.4;
    universe.add(core, ring);
    addInteractive(core, 'Community Core');

    const nodeMats = [mats.lime, mats.sage, mats.lavender, mats.peach];
    nodeMats.forEach((m, i) => {
      const orb = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.18, 20, 20)), m);
      universe.add(orb);
      orbiters.push({ object: orb, radius: 1.45, speed: 0.6 + i * 0.14, phase: i * 1.57, yAmp: 0.34, tilt: 0.25 });
      addInteractive(orb, `Circle Node ${i + 1}`);
    });
  }

  return {
    root,
    heroObject,
    interactiveTargets,
    orbiters,
    geometries,
    updateCustom,
  };
}
