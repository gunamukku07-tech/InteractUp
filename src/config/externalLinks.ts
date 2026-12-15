/**
 * Configurable External Application Links
 * Replace `null` with your real Google Form or registration URLs when ready.
 */
export interface ExternalApplicationConfig {
  immersionCohortFormUrl: string | null;
  speakBoothSlotFormUrl: string | null;
  circleMatchProfileFormUrl: string | null;
  chapterLeadApplicationUrl: string | null;
  startupLaunchPitchUrl: string | null;
  partnerInquiryFormUrl: string | null;
}

export const EXTERNAL_APPLICATION_LINKS: ExternalApplicationConfig = {
  immersionCohortFormUrl: null,
  speakBoothSlotFormUrl: null,
  circleMatchProfileFormUrl: null,
  chapterLeadApplicationUrl: null,
  startupLaunchPitchUrl: null,
  partnerInquiryFormUrl: null,
};
