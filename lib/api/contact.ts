export interface DataLiveContactRequestPayload {
  fullName: string
  email: string
  phone?: string
  company?: string
  industry?: string
  service?: string
  subject?: string
  message: string
  leadSource?: string
}

export interface DataLiveContactSuccessResponse {
  message: string
}

/**
 * Submits a DataLive Intelligence contact/audit request to POST /api/contact (Resend mail route).
 */
export async function submitDataLiveContactRequest(
  payload: DataLiveContactRequestPayload
): Promise<DataLiveContactSuccessResponse> {
  let response: Response
  try {
    response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    })
  } catch (networkError) {
    const details = networkError instanceof Error ? networkError.message : 'Network error'
    throw new Error(
      `Unable to reach the server (${details}). Please check your connection and try again.`
    )
  }

  const responseData = await response.json().catch(() => null)

  if (!response.ok) {
    const serverMessage =
      responseData?.message ||
      responseData?.error ||
      `Server returned HTTP ${response.status}`
    throw new Error(serverMessage)
  }

  return (
    (responseData as DataLiveContactSuccessResponse | null) ?? {
      message: 'Contact request submitted successfully',
    }
  )
}
