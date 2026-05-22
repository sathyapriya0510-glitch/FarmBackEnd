const express = require("express");
const app = express();
const connectDB = require("../database/connection");

// Separate function to fetch page data from database
async function getPageData() {
    try {
        const db = await connectDB();
        const pageData = await db.collection("pages").findOne();

        // Extract and return data from API response
        return {
            farmName: pageData?.FARM_NAME || "Farm Management",
            pageTitle: pageData?.PAGE_TITLE || "Thank You for Contacting Us",
            email: pageData?.EMAIL || "info@farmmanagement.com",
            phone: pageData?.PHONE_NUMBER || "+1 (555) 123-4567",
            url: pageData?.PAGE_URL || "www.farmmanagement.com",
            currentYear: pageData?.YEAR || new Date().getFullYear()
        };
    } catch (error) {
        console.error('Error fetching page data:', error);
        // Return default values if database call fails
        return {
            farmName: "Farm Management",
            pageTitle: "Thank You for Contacting Us",
            email: "info@farmmanagement.com",
            phone: "+1 (555) 123-4567",
            url: "www.farmmanagement.com",
            currentYear: new Date().getFullYear()
        };
    }
}

// Function to generate admin notification template
function generateAdminTemplate(recipientName, recipientEmail, message, farmName) {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Contact Form Submission</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            background-color: #f4f4f4;
            margin: 0;
            padding: 20px;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 10px;
            box-shadow: 0 0 20px rgba(0,0,0,0.1);
            overflow: hidden;
        }
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
        }
        .header h1 {
            margin: 0;
            font-size: 24px;
        }
        .content {
            padding: 30px;
        }
        .user-details {
            background-color: #f8f9fa;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 20px;
            border-left: 4px solid #667eea;
        }
        .detail-item {
            margin-bottom: 15px;
        }
        .detail-label {
            font-weight: bold;
            color: #667eea;
            display: inline-block;
            width: 100px;
        }
        .message-section {
            background-color: #fff;
            border: 1px solid #ddd;
            border-radius: 8px;
            padding: 20px;
        }
        .message-section h3 {
            color: #667eea;
            margin-top: 0;
        }
        .message-content {
            background-color: #f8f9fa;
            padding: 15px;
            border-radius: 5px;
            font-style: italic;
            border-left: 3px solid #667eea;
        }
        .footer {
            background-color: #2c3e50;
            color: white;
            padding: 20px;
            text-align: center;
            font-size: 14px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>📧 New Contact Form Submission</h1>
            <p>Someone has contacted ${farmName}</p>
        </div>
        
        <div class="content">
            <div class="user-details">
                <h3 style="color: #667eea; margin-top: 0;">👤 User Details</h3>
                <div class="detail-item">
                    <span class="detail-label">Name:</span>
                    <span>${recipientName}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Email:</span>
                    <span>${recipientEmail}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Date:</span>
                    <span>${new Date().toLocaleString()}</span>
                </div>
            </div>
            
            <div class="message-section">
                <h3>💬 Message</h3>
                <div class="message-content">
                    ${message || 'No message provided'}
                </div>
            </div>
        </div>
        
        <div class="footer">
            <p>This notification was sent from your ${farmName} contact form</p>
        </div>
    </div>
</body>
</html>
    `;
}

function generateThankYouTemplate(farmName, recipientName, email, phone, url, YEAR){
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Thank You for Contacting Us</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Arial', sans-serif;
            line-height: 1.6;
            color: #333;
            background-color: #f4f4f4;
        }
        
        .email-container {
            margin: 0 auto;
            background-color: #ffffff;
            box-shadow: 0 0 20px rgba(0,0,0,0.1);
        }
        
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 20px;
            text-align: center;
        }
        
        .logo {
            width: 80px;
            height: 80px;
            background-color: white;
            border-radius: 50%;
            margin: 0 auto 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            font-weight: bold;
            color: #667eea;
        }
        
        .header h1 {
            font-size: 28px;
            font-weight: 300;
        }
        
        .header p {
            font-size: 14px;
            opacity: 0.9;
        }
        
        .content {
            padding: 40px 30px;
        }
        
        .thank-you-message {
            margin-bottom: 30px;
        }
        
        .thank-you-message h2 {
            color: #667eea;
            font-size: 26px;
            margin-bottom: 12px;
        }
        
        .thank-you-message p {
            font-size: 16px;
            color: #666;
            line-height: 1.8;
        }
        
        .footer {
             background-color: #2c3e50;
             color: white;
             padding: 30px 20px;
         }
         
         .footer-content {
             display: flex;
             justify-content: space-between !important;
             margin: 0 auto;
         }
         
         .footer-contact h4 {
             color: #667eea;
             margin-bottom: 15px;
             font-size: 16px;
         }
         
         .footer-contact-item {
             display: flex;
             align-items: center;
             gap: 8px;
             margin-bottom: 8px;
             font-size: 14px;
         }

         .footer-contact-item-text {
         color: white !important; 
         text-decoration: none !important;
         margin-left: 10px;
         }

        .footer-contact-item-text a{
            color: white !important; 
            text-decoration: none !important;
         }
         
         .footer-logo {
             width: 60px;
             height: 60px;
             background-color: white;
             border-radius: 50%;
             margin: 0 auto 15px;
             display: flex;
             align-items: center;
             justify-content: center;
             font-size: 18px;
             font-weight: bold;
             color: #2c3e50;
         }
         
         .footer-year {
             font-size: 14px;
             opacity: 0.8;
         }
         
         .copyright {
             font-size: 12px;
             opacity: 0.7;
             margin-top: 20px;
             text-align: end;
             border-top: 1px solid #34495e;
             padding-top: 15px;
         }
        
        @media (max-width: 600px) {
             .email-container {
                 margin: 0;
                 box-shadow: none;
             }
             
             .content {
                 padding: 20px 15px;
             }
             
             .footer-content {
                 flex-direction: column;
                 gap: 20px;
                 text-align: center;
             }
             
             .footer-left {
                 order: 2;
             }
             
             .footer-right {
                 order: 1;
             }
         }
    </style>
</head>
<body>
    <div class="email-container">
        <!-- Header -->
         <div class="header">
             <div class="logo">🌱</div>
             <h1>${farmName}</h1>
             <p>Your Trusted Agricultural Partner</p>
         </div>
        
        <!-- Main Content -->
        <div class="content">
            <div class="thank-you-message">
                <h2>Thank You for Contacting Us, ${recipientName}!</h2>
                <p>We have received your message and truly appreciate you taking the time to reach out to us. Our team will review your inquiry and get back to you within 24 hours.</p>
            </div>
        </div>
        
        <!-- Footer -->
         <div class="footer">
             <div class="footer-content" style="justify-content: space-between;">
                 <!-- Left Column - Contact Info -->
                 <div class="footer-left">
                     <div class="footer-contact">
                         <h4>Contact Us</h4>
                         <div class="footer-contact-item">
                             <span>📧</span>
                             <span class="footer-contact-item-text">${email}</span>
                         </div>
                         <div class="footer-contact-item">
                             <span>📱</span>
                             <span class="footer-contact-item-text">${phone}</span>
                         </div>
                         <div class="footer-contact-item">
                             <span>🌐</span>
                             <span class="footer-contact-item-text">${url}</span>
                         </div>
                     </div>
                 </div>
                 
                 <!-- Right Column - Logo and Year -->
                 <div class="footer-right">
                     <div class="footer-logo">🌱</div>
                     <div class="footer-year">&copy; ${farmName}</div>
                 </div>
             </div>
             
             <div class="copyright">
                 <p>&copy; ${YEAR} ${farmName}. All rights reserved.</p>
                 <p>This email was sent to you because you contacted us through our website.</p>
             </div>
         </div>
    </div>
</body>
</html>
    `
}

// Email template for "Thank You for contacting us"
app.post("/thankYouTemplate", async (req, res) => {
    try {
        // Get recipient details from frontend
        const { recipientEmail, recipientName, message } = req.body;
        
        // Validate required fields
        if (!recipientEmail || !recipientName) {
            return res.status(400).json({
                status: 'error',
                message: 'Recipient email and name are required'
            });
        }
        
        // Call the separate function to get page data
        const { farmName, pageTitle, email, phone, url, currentYear } = await getPageData();

        const emailTemplate = generateThankYouTemplate(farmName, recipientName, email, phone, url, currentYear);         
        const nodemailer = require('nodemailer');
        const transporter = nodemailer.createTransport({
             service: 'gmail',
             auth: {
                 user: 'nishanthkanii@gmail.com',
                 pass: 'xvlt nwbf dpwy lexn'
             }
         });
         
         let response = await transporter.sendMail({
             from: 'nishanthkanii@gmail.com',
             to: recipientEmail,
             subject: `Thank You for Contacting ${farmName}`,
             html: emailTemplate
         });
         // Generate admin notification template
         const adminEmails = await getAdminEmails();
         let adminResponses = [];
         if(adminEmails){
         const adminTemplate = generateAdminTemplate(recipientName, recipientEmail, message, farmName);
         const adminEmailPromises = adminEmails.map(adminEmail => 
             transporter.sendMail({
                from: 'nishanthkanii@gmail.com',
                to: adminEmail,
                subject: `New Contact Form Submission from ${recipientName}`,
                html: adminTemplate
             })
         );
        adminResponses = await Promise.all(adminEmailPromises);
        }
         
        res.status(200).json({
            status: 'success',
            message: 'Emails sent successfully',
            data: {
                recipientEmail: recipientEmail,
                recipientName: recipientName,
                farmName: farmName,
                customerEmailSent: response,
                adminEmailsSent: adminResponses,
                adminEmailCount: adminEmails.length
            }
        });
        
    } catch (error) {
        console.error('Error generating email template:', error);
        res.status(500).json({
            status: 'error',
            message: 'Error generating email template',
            error: error.message
        });
    }
});

async function getAdminEmails(){
    const db = await connectDB();
    const pageData = await db.collection("adminEmails").findOne();
    console.log("pageData", pageData);
    return pageData.ADMINEMAILS ? pageData.ADMINEMAILS : [];
}


module.exports = app;