const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
const ENQUIRY_ENDPOINT = `${API_BASE}/api/enquiry`;

/**
 * Sends an enquiry payload (with optional File attachment) to the SMTP backend API.
 * Uses multipart/form-data when a drawing file is provided, or JSON otherwise.
 */
export async function sendEnquiry(data, drawingFile = null) {
  let response;

  if (drawingFile) {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, String(value));
      }
    });
    formData.append('drawing', drawingFile);

    response = await fetch(ENQUIRY_ENDPOINT, {
      method: 'POST',
      body: formData
    });
  } else {
    response = await fetch(ENQUIRY_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });
  }

  let result = null;
  try {
    result = await response.json();
  } catch {
    result = null;
  }

  if (!response.ok || !result?.ok) {
    throw new Error(
      result?.message || 'Unable to send enquiry right now. Please try again or call +91 97663 64841.'
    );
  }

  return result;
}
