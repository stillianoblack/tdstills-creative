export type FashionCampaignCredits = {
  fashionDirector?: string;
  creativeDirector?: string;
  creativeConsultant?: string;
  photographer?: string;
  productionCompany?: string;
  year?: string;
  contribution?: string;
  additionalCredits?: readonly string[];
};

export type FashionCampaign = {
  title: string;
  brand?: string;
  videoSrc?: string;
  poster?: string;
  credits: FashionCampaignCredits;
};

/**
 * Future fashion campaign films belong here once approved footage
 * and verified credits are supplied. An empty list renders nothing.
 */
export const fashionCampaigns: readonly FashionCampaign[] = [];
