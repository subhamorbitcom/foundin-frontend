export interface AuditSummary {
  client: string
  audit_date: string
  auditor: string
  reference_notification: string
  total_products: number
  violations: number
  compliant: number
  not_scheduled: number
  total_exposure: string
  total_exposure_numeric: number
  compliance_score: number
  highest_risk_brand: string
  highest_risk_generic: string
  highest_risk_variance: number
  daily_cost_of_inaction: number
  audit_period_months: number
  penalty_rate_percent: number
  interest_rate_percent: number
}

export interface AuditProduct {
  Brand_Name: string
  Generic_Name: string
  Strength: string
  Dosage_Form: string
  Pack_Size: number
  Current_MRP: number
  Ceiling_PTR_Per_Unit: number | null
  GST_Rate: number | null
  Permissible_Unit_MRP: number | null
  Permissible_Pack_MRP: number | null
  Variance: number | null
  Status: string
  Priority: string
  Recommended_Action: string
  Potential_Liability: string
  Potential_Liability_Numeric: number
  Months_Violated: number
  Overcharge_Percent: number
}

export interface AuditData {
  summary: AuditSummary
  products: AuditProduct[]
}
