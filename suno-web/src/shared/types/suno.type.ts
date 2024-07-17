export enum TSunoAccountType {
  MONTHLY = 'monthly',
  YEARLY = 'yearly',
}

export interface ISunoAccount {
  account_id: string;
  account_name: string;
  account_identifier: string;
  credit_limit: number;
  credit_usage: number;
  credit_remain: number;
  period: TSunoAccountType;
  job_limit: number;
  job_usage: number;
  job_remain: number;
  session_client: string;
  user_limit: number;
  user_usage: number;
  user_remain: number;
  assignUser?: any;
}
