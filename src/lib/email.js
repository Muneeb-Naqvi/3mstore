import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_SMTP_HOST || process.env.SMTP_HOST,
  port: parseInt(process.env.EMAIL_SMTP_PORT || process.env.SMTP_PORT || '587'),
  secure: (process.env.EMAIL_SMTP_PORT || process.env.SMTP_PORT) === '465',
  auth: {
    user: process.env.EMAIL_USER || process.env.SMTP_USER,
    pass: process.env.EMAIL_PASSWORD || process.env.SMTP_PASS,
  },
});

// Email validation function
export function validateEmail(email) {
  if (!email || typeof email !== 'string') {
    return { valid: false, error: 'Email is required' };
  }
  
  // Basic format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { valid: false, error: 'Invalid email format' };
  }
  
  // Check for common fake email patterns
  const fakePatterns = [
    /^test@/i,
    /^fake@/i,
    /^example@/i,
    /^temp@/i,
    /^dummy@/i,
    /^asdf@/i,
    /^qwerty@/i,
    /^123@/i,
    /^abc@/i,
    /@test\./i,
    /@fake\./i,
    /@example\./i,
    /@temp\./i,
    /@dummy\./i,
    /@asdf\./i,
    /@qwerty\./i,
    /@123\./i,
    /@abc\./i,
    /\.test$/i,
    /\.fake$/i,
    /\.example$/i,
    /\.temp$/i,
    /\.dummy$/i,
    /\.asdf$/i,
    /\.qwerty$/i,
    /\.123$/i,
    /\.abc$/i,
  ];
  
  for (const pattern of fakePatterns) {
    if (pattern.test(email)) {
      return { valid: false, error: 'Please use a valid email address' };
    }
  }
  
  // Check for valid domain extensions
  const validDomains = [
    '.com', '.org', '.net', '.edu', '.gov', '.io', '.co', '.pk', '.com.pk',
    '.co.uk', '.de', '.fr', '.jp', '.cn', '.in', '.au', '.ca', '.br', '.ru',
    '.za', '.mx', '.it', '.es', '.nl', '.se', '.no', '.dk', '.fi', '.pl',
    '.be', '.at', '.ch', '.ie', '.pt', '.gr', '.cz', '.hu', '.ro', '.bg',
    '.hr', '.sk', '.si', '.lt', '.lv', '.ee', '.cy', '.mt', '.lu', '.is',
  ];
  
  const hasValidDomain = validDomains.some(domain => 
    email.toLowerCase().endsWith(domain)
  );
  
  if (!hasValidDomain) {
    return { valid: false, error: 'Please use a valid email domain' };
  }
  
  return { valid: true, error: null };
}

export async function sendWelcomeEmail({ name, email }) {
  try {
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 8px; }
            .content { padding: 30px 0; }
            .footer { text-align: center; color: #999; font-size: 12px; margin-top: 30px; }
            .cta-button { display: inline-block; background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 4px; margin-top: 20px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Welcome to 3M Store</h1>
            </div>
            <div class="content">
              <p>Hi ${name},</p>
              <p>Welcome to 3M Store! We're thrilled to have you as part of our community.</p>
              <p>We offer a wide range of premium smart tech products including smartwatches, earbuds, power banks, and more. All our products are 100% original and come with warranty.</p>
              <p>Here's what you can expect from us:</p>
              <ul>
                <li>Fast and reliable delivery</li>
                <li>Best prices in the market</li>
                <li>100% original products</li>
                <li>Excellent customer support</li>
              </ul>
              <p>Start exploring our collection today and find your next favorite tech product!</p>
              <a href="${process.env.APP_URL}" class="cta-button">Shop Now</a>
            </div>
            <div class="footer">
              <p>3M Store &copy; 2024. All rights reserved.</p>
              <p>If you have any questions, feel free to contact us at ${process.env.EMAIL_FROM}</p>
            </div>
          </div>
        </body>
      </html>
    `;

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: 'Welcome to 3M Store - Your Smart Tech Partner',
      html: htmlContent,
    });

    console.log('[v0] Welcome email sent to:', email);
    return true;
  } catch (error) {
    console.error('[v0] Error sending welcome email:', error);
    return false;
  }
}

export async function sendOrderConfirmationEmail(params) {
  try {
    const itemsHtml = params.items
      .map(
        (item) => `
      <tr>
        <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.name}</td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center;">${item.quantity}</td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">Rs. ${item.price}</td>
      </tr>
    `
      )
      .join('');

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 8px; }
            .order-number { font-size: 24px; font-weight: bold; margin-top: 10px; }
            .content { padding: 30px 0; }
            .order-details { background: #f9f9f9; padding: 20px; border-radius: 4px; margin: 20px 0; }
            table { width: 100%; }
            .total-row { font-size: 18px; font-weight: bold; }
            .footer { text-align: center; color: #999; font-size: 12px; margin-top: 30px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Order Confirmed!</h1>
              <div class="order-number">Order #${params.orderNumber}</div>
            </div>
            <div class="content">
              <p>Hi ${params.name},</p>
              <p>Thank you for your order. We're processing it and will ship it soon.</p>
              
              <div class="order-details">
                <h3>Order Summary</h3>
                <table>
                  <thead>
                    <tr style="border-bottom: 2px solid #ddd;">
                      <th style="padding: 10px; text-align: left;">Product</th>
                      <th style="padding: 10px; text-align: center;">Qty</th>
                      <th style="padding: 10px; text-align: right;">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${itemsHtml}
                  </tbody>
                </table>
                <div style="margin-top: 20px; padding-top: 20px; border-top: 2px solid #ddd;">
                  <p style="font-size: 18px; font-weight: bold; margin: 0;">Total: Rs. ${params.totalAmount}</p>
                </div>
              </div>

              <p>You can track your order status in your account on our website.</p>
              ${params.estimatedDelivery ? `<p>Estimated Delivery: ${params.estimatedDelivery}</p>` : ''}
              <p>If you have any questions about your order, please contact our support team.</p>
            </div>
            <div class="footer">
              <p>3M Store &copy; 2024. All rights reserved.</p>
              <p>For support, contact us at ${process.env.EMAIL_FROM}</p>
            </div>
          </div>
        </body>
      </html>
    `;

    // Send to customer
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: params.email,
      subject: `Order Confirmation - ${params.orderNumber}`,
      html: htmlContent,
    });

    console.log('[v0] Order confirmation email sent to customer:', params.email);

    // Send to admin
    const adminEmail = process.env.ADMIN_EMAIL || process.env.EMAIL_FROM;
    if (adminEmail) {
      const adminHtmlContent = `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <style>
              body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #eb3223 0%, #b82625 100%); color: white; padding: 30px; text-align: center; border-radius: 8px; }
              .order-number { font-size: 24px; font-weight: bold; margin-top: 10px; }
              .content { padding: 30px 0; }
              .order-details { background: #f9f9f9; padding: 20px; border-radius: 4px; margin: 20px 0; }
              table { width: 100%; }
              .customer-info { background: #fff3cd; padding: 15px; border-radius: 4px; margin: 20px 0; border-left: 4px solid #ffc107; }
              .footer { text-align: center; color: #999; font-size: 12px; margin-top: 30px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>New Order Received!</h1>
                <div class="order-number">Order #${params.orderNumber}</div>
              </div>
              <div class="content">
                <p>A new order has been placed on 3M Store.</p>
                
                <div class="customer-info">
                  <h3>Customer Information</h3>
                  <p><strong>Name:</strong> ${params.name}</p>
                  <p><strong>Email:</strong> ${params.email}</p>
                  ${params.phone ? `<p><strong>Phone:</strong> ${params.phone}</p>` : ''}
                  ${params.address ? `<p><strong>Address:</strong> ${params.address}</p>` : ''}
                </div>
                
                <div class="order-details">
                  <h3>Order Summary</h3>
                  <table>
                    <thead>
                      <tr style="border-bottom: 2px solid #ddd;">
                        <th style="padding: 10px; text-align: left;">Product</th>
                        <th style="padding: 10px; text-align: center;">Qty</th>
                        <th style="padding: 10px; text-align: right;">Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${itemsHtml}
                    </tbody>
                  </table>
                  <div style="margin-top: 20px; padding-top: 20px; border-top: 2px solid #ddd;">
                    <p style="font-size: 18px; font-weight: bold; margin: 0;">Total: Rs. ${params.totalAmount}</p>
                  </div>
                </div>

                <p>Please process this order as soon as possible.</p>
              </div>
              <div class="footer">
                <p>3M Store Admin Panel</p>
              </div>
            </div>
          </body>
        </html>
      `;

      await transporter.sendMail({
        from: process.env.EMAIL_FROM,
        to: adminEmail,
        subject: `New Order Alert - ${params.orderNumber}`,
        html: adminHtmlContent,
      });

      console.log('[v0] Order notification email sent to admin:', adminEmail);
    }

    return true;
  } catch (error) {
    console.error('[v0] Error sending order confirmation email:', error);
    return false;
  }
}

export async function sendOrderUpdateEmail(params) {
  try {
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 8px; }
            .order-number { font-size: 24px; font-weight: bold; margin-top: 10px; }
            .content { padding: 30px 0; }
            .status-update { background: #d4edda; padding: 20px; border-radius: 4px; margin: 20px 0; border-left: 4px solid #28a745; }
            .footer { text-align: center; color: #999; font-size: 12px; margin-top: 30px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Order Update</h1>
              <div class="order-number">Order #${params.orderNumber}</div>
            </div>
            <div class="content">
              <p>Hi ${params.name},</p>
              <p>Your order has been updated.</p>
              
              <div class="status-update">
                <h3>Status Update</h3>
                <p><strong>New Status:</strong> ${params.status}</p>
                ${params.trackingNumber ? `<p><strong>Tracking Number:</strong> ${params.trackingNumber}</p>` : ''}
                ${params.estimatedDelivery ? `<p><strong>Estimated Delivery:</strong> ${params.estimatedDelivery}</p>` : ''}
                ${params.notes ? `<p><strong>Notes:</strong> ${params.notes}</p>` : ''}
              </div>

              <p>You can track your order status in your account on our website.</p>
              <p>If you have any questions, please contact our support team.</p>
            </div>
            <div class="footer">
              <p>3M Store &copy; 2024. All rights reserved.</p>
              <p>For support, contact us at ${process.env.EMAIL_FROM}</p>
            </div>
          </div>
        </body>
      </html>
    `;

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: params.email,
      subject: `Order Update - ${params.orderNumber}`,
      html: htmlContent,
    });

    console.log('[v0] Order update email sent to:', params.email);
    return true;
  } catch (error) {
    console.error('[v0] Error sending order update email:', error);
    return false;
  }
}

// Test email sending (optional)
export async function testEmailConnection() {
  try {
    await transporter.verify();
    console.log('[v0] Email service is ready');
    return true;
  } catch (error) {
    console.error('[v0] Email service error:', error);
    return false;
  }
}
