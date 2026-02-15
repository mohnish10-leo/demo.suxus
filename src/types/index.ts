export type ReportStatus = 'draft' | 'paid' | 'generated';

export interface Report {
    id: string;
    user_id: string;
    input_text: string;
    feature_description?: string;
    status: ReportStatus;
    payment_id?: string;
    generated_output?: string;
    created_at: string;
}

export interface Payment {
    id: string;
    user_id: string;
    razorpay_payment_id: string;
    razorpay_order_id: string;
    amount: number;
    status: string;
    created_at: string;
}

export interface TestCase {
    id: string;
    title: string;
    preconditions: string;
    steps: string[];
    expected_result: string;
    type: 'functional' | 'edge' | 'negative' | 'api';
}
