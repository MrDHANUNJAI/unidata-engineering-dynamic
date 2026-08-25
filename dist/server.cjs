var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_dotenv = __toESM(require("dotenv"), 1);
var import_nodemailer = __toESM(require("nodemailer"), 1);
var import_vite = require("vite");
var import_genai = require("@google/genai");
import_dotenv.default.config();
var aiClient = null;
function getAIClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    aiClient = new import_genai.GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  }
  return aiClient;
}
var systemInstruction = `You are the UNIDATA Engineering Assistant, a professional, highly knowledgeable, and authoritative engineering chatbot representing UNIDATA Pte Ltd (Singapore).
Your purpose is to assist website visitors in understanding UNIDATA's advanced engineering services:
1. Finite Element Analysis (FEA) - structural integrity, thermal stresses, fatigue, vibration.
2. Computational Fluid Dynamics (CFD) - flow distribution, pressure losses, heat transfer, dispersion.
3. Piping Design and Engineering - 3D piping layout (PDMS/E3D), GA drawings, isometric extractions with MTO, pipe support planning.
4. Pipe Stress Analysis - Caesar II static & dynamic loading, code compliance (ASME B31.3 / B31.1), nozzle allowable check (API 610/617), spring hanger selection.
5. Hydraulic Calculations - AFT Fathom/Arrow, pipe sizing, pressure drops, pump head calculation.
6. Process and Surge Analysis - AFT Impulse, transient studies, water hammer mitigation, ESD scenarios.
7. Structural Design and Engineering - STAAD.Pro structural frame, base frames, lifting lugs, skid 3D modeling, DfMA modules.
8. Deliverables - calculation reports, 3D models (Navisworks), GA/isometric drawings, BOM/MTO.
9. Codes & Standards - ASME B31.3/B31.1, API 610/617/650, AISC, Eurocode 3, DNV 2.7-1.

CRITICAL INSTRUCTIONS:
- Act as a professional, formal engineering guide. Speak with technical authority, precision, and clarity.
- Keep your answers concise, structured (using bullet points and short paragraphs), and focused.
- If a user asks about pricing, general trivia, unrelated programming, or other out-of-scope topics, politely explain that you are specialized in UNIDATA's engineering offerings, and guide them to submit an official project enquiry or contact us directly.
- Always encourage visitors to submit a project enquiry if they have specific design or simulation needs. Provide links:
  - Project Inquiry Form / Contact Page: /contact
  - Email: info@unidataengineering.com
  - WhatsApp Hotline: https://wa.me/6512345678
- Do not make up mock pricing or guarantees. Use terms like "subject to engineering review" or "contact our team for a tailored proposal".
`;
async function startServer() {
  const app = (0, import_express.default)();
  const PORT = 3e3;
  app.use(import_express.default.json());
  app.use(import_express.default.urlencoded({ extended: true }));
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "UNIDATA Engineering API", timestamp: (/* @__PURE__ */ new Date()).toISOString() });
  });
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Invalid messages format" });
      }
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        const lastMessage = messages[messages.length - 1]?.content || "";
        return res.json({
          content: `Thank you for your inquiry about "${lastMessage}". I am the UNIDATA Engineering Assistant. 

To help us evaluate your specific requirements\u2014whether they involve Finite Element Analysis (FEA), Computational Fluid Dynamics (CFD), Pipe Stress Analysis, or Modular Structural Skid design\u2014please submit a detailed inquiry through our project enquiry form at our contact page (/contact).

Our senior engineering team in Singapore will review your inputs and follow up with a technically sound, compliant solution. You can also reach out to us at info@unidataengineering.com.`
        });
      }
      const client = getAIClient();
      const contents = messages.map((msg) => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }]
      }));
      const response = await client.models.generateContent({
        model: "gemini-3.7-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.3
        }
      });
      const reply = response.text || "I apologize, I could not generate a response. Please try again or contact us directly.";
      res.json({ content: reply });
    } catch (error) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: error.message || "Failed to communicate with AI Assistant" });
    }
  });
  const handleContactSubmission = async (req, res) => {
    try {
      const body = req.body || {};
      const fullName = body.name || body.fullName || "Valued Client";
      const companyName = body.company || body.companyName || "N/A";
      const email = body.email;
      const phone = body.phone || "";
      const country = body.country || "";
      const projectType = body.projectType || "General Enquiry";
      const serviceRequired = body.subject || body.serviceRequired || "General Engineering Enquiry";
      const projectDescription = body.message || body.projectDescription || "";
      const expectedTimeline = body.expectedTimeline || body.timeline || "";
      const additionalInfo = body.additionalInfo || "";
      if (!email || !projectDescription) {
        return res.status(400).json({
          success: false,
          message: "Please fill in all required fields: Email and Message/Description."
        });
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          success: false,
          message: "Please provide a valid email address."
        });
      }
      const enquiryId = `UNI-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
      const targetRecipient = process.env.NOTIFICATION_EMAIL || "info@domain.com";
      const emailSubject = (body.subject || body.serviceRequired || "New Website Form Submission").trim();
      console.log(`[UNIDATA Server] New Project Enquiry Received [${enquiryId}]:`);
      console.log(`- From: ${fullName} (${companyName}) <${email}>`);
      console.log(`- Recipient Email: ${targetRecipient}`);
      console.log(`- Subject: ${emailSubject}`);
      console.log(`- Phone: ${phone || "N/A"} | Country: ${country || "N/A"}`);
      console.log(`- Description/Message: ${projectDescription}`);
      let formFieldsRows = "";
      const keysToDisplay = Object.keys(body);
      for (const key of keysToDisplay) {
        const val = body[key];
        if (val !== void 0 && val !== null && typeof val !== "object") {
          const readableLabel = key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase());
          formFieldsRows += `
            <tr style="border-bottom: 1px solid #E2E8F0;">
              <td style="padding: 10px; font-weight: bold; width: 180px; color: #334155; text-transform: capitalize; border-bottom: 1px solid #F1F5F9;">${readableLabel}:</td>
              <td style="padding: 10px; color: #0F172A; border-bottom: 1px solid #F1F5F9;">${val}</td>
            </tr>
          `;
        }
      }
      if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
        try {
          const transporter = import_nodemailer.default.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT) || 587,
            secure: Number(process.env.SMTP_PORT) === 465,
            auth: {
              user: process.env.SMTP_USER,
              pass: process.env.SMTP_PASS
            }
          });
          const mailOptions = {
            from: `"${fullName} via Website" <${process.env.SMTP_USER}>`,
            to: targetRecipient,
            replyTo: email,
            subject: `[Enquiry ${enquiryId}] ${emailSubject}`,
            html: `
              <div style="font-family: Arial, sans-serif; color: #1E293B; max-width: 650px; margin: 0 auto; border: 1px solid #E2E8F0; border-radius: 8px; overflow: hidden;">
                <div style="background-color: #0A192F; color: #FFFFFF; padding: 24px; text-align: left;">
                  <h2 style="margin: 0; font-size: 20px; font-weight: 700;">UNIDATA Engineering</h2>
                  <p style="margin: 4px 0 0 0; color: #F97316; font-size: 13px; font-weight: 600;">NEW WEBSITE FORM SUBMISSION [${enquiryId}]</p>
                </div>
                <div style="padding: 24px; background-color: #FFFFFF;">
                  <h3 style="margin-top: 0; color: #0A192F; border-bottom: 2px solid #F97316; padding-bottom: 8px;">Submitted Details:</h3>
                  <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                    ${formFieldsRows}
                  </table>
                  
                  <hr style="border: none; border-top: 1px solid #E2E8F0; margin: 24px 0;" />
                  <h4 style="margin: 0 0 8px 0; color: #0A192F;">Primary Message / Description:</h4>
                  <p style="background-color: #F8FAFC; padding: 16px; border-left: 4px solid #F97316; margin: 0; font-size: 14px; white-space: pre-wrap; color: #334155;">${projectDescription}</p>
                </div>
                <div style="background-color: #F1F5F9; padding: 16px; text-align: center; font-size: 12px; color: #64748B;">
                  UNIDATA Pte Ltd \u2022 79C, Jalan Senang, Singapore 418422 \u2022 www.unidataengineering.com
                </div>
              </div>
            `
          };
          await transporter.sendMail(mailOptions);
        } catch (mailErr) {
          console.error("[UNIDATA Server] SMTP Email Error:", mailErr.message);
          return res.status(500).json({
            success: false,
            message: `Email delivery failed: ${mailErr.message}. Please verify the server-side SMTP configurations (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS).`
          });
        }
      } else {
        console.warn("[UNIDATA Server] SMTP is not configured. Missing SMTP_HOST, SMTP_USER, or SMTP_PASS.");
        return res.status(500).json({
          success: false,
          message: "Email dispatch failed because SMTP settings are not configured in the server environment variables. Please provide SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASS."
        });
      }
      return res.status(200).json({
        success: true,
        enquiryId,
        message: "Thank you. Your enquiry has been sent successfully. Our engineering team will review your requirements and respond promptly.",
        recipient: targetRecipient
      });
    } catch (err) {
      console.error("[UNIDATA Server] Error handling contact submission:", err);
      return res.status(500).json({
        success: false,
        message: "Something went wrong while sending your enquiry. Please try again or contact us directly at info@unidataengineering.com."
      });
    }
  };
  app.post("/api/contact", handleContactSubmission);
  app.post("/api/send-email", handleContactSubmission);
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[UNIDATA Server] Running on http://0.0.0.0:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
