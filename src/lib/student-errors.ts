export function paymentError(error:unknown):string {
 const text=error instanceof Error?error.message:typeof error==='string'?error:error&&typeof error==='object'&&'message' in error&&typeof error.message==='string'?error.message:'';
 if(/missing receipt|upload your receipt|receipt.*required/i.test(text))return 'Choose a receipt file first.';
 if(/already|duplicate|pending order/i.test(text))return 'Receipt already submitted. Check Payment history for the review result.';
 if(/upload/i.test(text))return 'Upload failed. Check your connection and try again.';
 return 'Could not submit the receipt. Check your connection and try again.';
}
export const receiptValidationMessage='Choose a JPG, PNG or PDF file smaller than 10 MB.';