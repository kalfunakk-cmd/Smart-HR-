import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Smart HR Expert Server is running" });
  });

  // Mock Dashboard Data
  app.get("/api/dashboard/stats", (req, res) => {
    res.json({
      dailyQueries: 145,
      topQuestions: ["سياسة الإجازات السنوية", "تقييم الأداء", "بدل السكن"],
      satisfaction: 94,
      topTopics: ["الإجازات", "الرواتب", "التدريب"],
      aiSuggestions: [
        "تحديث سياسة العمل عن بعد لزيادة رضا الموظفين.",
        "تبسيط إجراءات طلب التدريب الخارجي.",
        "إضافة قسم خاص للصحة النفسية في دليل الموظف."
      ]
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
