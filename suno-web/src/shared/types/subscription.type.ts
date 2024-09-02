export enum ESubscriptionStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  EXPIRED = 'expired',
  PENDING = 'pending',
  TRIALING = 'trialing',
  CANCELED = 'canceled',
  PAST_DUE = 'past_due',
  UNPAID = 'unpaid',
  COMPLETED = 'completed',
  FREE = 'free',
}

export interface ISubscription {
  subscriptionId?: string;
  productId?: string;
  planName?: string;
  startDate?: string;
  endDate?: string;
  status?: ESubscriptionStatus;
  creditsLimit?: number;
  creditsUsage?: number;
  creditsRemain?: number;
  songsLimit?: number;
  songsUsage?: number;
  songsRemain?: number;
  jobsLimit?: number;
  jobsUsage?: number;
  jobsRemain?: number;
  currency?: string;
  cancelAtPeriodEnd?: boolean;
  cancelAt?: string | null;
}
