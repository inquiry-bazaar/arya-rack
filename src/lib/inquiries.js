export async function sendInquiry(inquiry) {
  try {
    const response = await fetch("https://brandbnalo.com/api/form/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: inquiry.name || "",
        email: inquiry.email || "",
        phone: inquiry.phone || "",

        product: inquiry.product || "",
        message: inquiry.message || "",
        platform: window.location.href,
        platformEmail: "aryaindustry36@gmail.com",
        supplierToken: "6a29506d0dd27bd1398dd5f8",
        place: inquiry.place || "N/A",
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result?.message || `HTTP Error: ${response.status}`);
    }

    if (!result?.success) {
      throw new Error(result?.message || "Failed to send enquiry.");
    }

    return result;
  } catch (error) {
    console.error("Inquiry API Error:", error);
    throw error;
  }
}

export function openInquiryWhatsApp({
  name,
  email,
  phone,
  product,
  message,
}) {
  const whatsappText = `Hi, I am ${name}.

Email: ${email || "N/A"}
Phone: ${phone || "N/A"}
Product: ${product || "N/A"}

Message: ${message || "N/A"}

Website: ${window.location.href}`;

  const whatsappUrl = `https://wa.me/918587901795?text=${encodeURIComponent(
    whatsappText
  )}`;

  window.open(whatsappUrl, "_blank");
}