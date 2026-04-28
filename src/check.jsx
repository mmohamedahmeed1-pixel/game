import React, { useState } from "react";
import {
  Box,
  Typography,
  MenuItem,
  Select,
  Button,
  Card,
  CardContent,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

export default function Check() {
  const { gameSlug } = useParams();
  const navigate = useNavigate();

  // 🔥 30 لعبة كاملة
  const games = [
    { name: "GTA V", slug: "gtav", img: "https://cdn.akamai.steamstatic.com/steam/apps/271590/header.jpg", level: 2 },
    { name: "Cyberpunk 2077", slug: "cyberpunk2077", img: "https://cdn.akamai.steamstatic.com/steam/apps/1091500/header.jpg", level: 5 },
    { name: "Red Dead Redemption 2", slug: "rdr2", img: "https://cdn.akamai.steamstatic.com/steam/apps/1174180/header.jpg", level: 4 },
    { name: "Elden Ring", slug: "eldenring", img: "https://cdn.akamai.steamstatic.com/steam/apps/1245620/header.jpg", level: 4 },
    { name: "The Witcher 3", slug: "witcher3", img: "https://cdn.akamai.steamstatic.com/steam/apps/292030/header.jpg", level: 3 },
    { name: "Resident Evil 4", slug: "re4", img: "https://cdn.akamai.steamstatic.com/steam/apps/2050650/header.jpg", level: 3 },
    { name: "FIFA 23", slug: "fifa23", img: "https://cdn.akamai.steamstatic.com/steam/apps/1811260/header.jpg", level: 2 },
    { name: "Call of Duty MW2", slug: "mw2", img: "https://cdn.akamai.steamstatic.com/steam/apps/1938090/header.jpg", level: 4 },
    { name: "Battlefield 2042", slug: "bf2042", img: "https://cdn.akamai.steamstatic.com/steam/apps/1517290/header.jpg", level: 5 },
    { name: "PUBG", slug: "pubg", img: "https://cdn.akamai.steamstatic.com/steam/apps/578080/header.jpg", level: 3 },

    { name: "Fortnite", slug: "fortnite", img: "https://cdn2.unrealengine.com/fortnite-1920x1080.jpg", level: 2 },
    { name: "God of War", slug: "gow", img: "https://cdn.akamai.steamstatic.com/steam/apps/1593500/header.jpg", level: 4 },
    { name: "Horizon Zero Dawn", slug: "hzd", img: "https://cdn.akamai.steamstatic.com/steam/apps/1151640/header.jpg", level: 4 },
    { name: "Spider-Man", slug: "spiderman", img: "https://cdn.akamai.steamstatic.com/steam/apps/1817070/header.jpg", level: 4 },
    { name: "Days Gone", slug: "daysgone", img: "https://cdn.akamai.steamstatic.com/steam/apps/1259420/header.jpg", level: 3 },
    { name: "Far Cry 6", slug: "farcry6", img: "https://cdn.akamai.steamstatic.com/steam/apps/2369390/header.jpg", level: 4 },
    { name: "Watch Dogs 2", slug: "wd2", img: "https://cdn.akamai.steamstatic.com/steam/apps/447040/header.jpg", level: 3 },
    { name: "NFS Heat", slug: "nfsheat", img: "https://cdn.akamai.steamstatic.com/steam/apps/1222680/header.jpg", level: 3 },
    { name: "Forza Horizon 5", slug: "fh5", img: "https://cdn.akamai.steamstatic.com/steam/apps/1551360/header.jpg", level: 5 },
    { name: "Dying Light 2", slug: "dl2", img: "https://cdn.akamai.steamstatic.com/steam/apps/534380/header.jpg", level: 4 },

    { name: "Minecraft", slug: "minecraft", img: "https://cdn.akamai.steamstatic.com/steam/apps/1789480/header.jpg", level: 1 },
    { name: "Among Us", slug: "amongus", img: "https://cdn.akamai.steamstatic.com/steam/apps/945360/header.jpg", level: 1 },
    { name: "Fall Guys", slug: "fallguys", img: "https://cdn.akamai.steamstatic.com/steam/apps/1097150/header.jpg", level: 2 },
    { name: "Valorant", slug: "valorant", img: "https://images.contentstack.io/v3/assets/bltb6530b271fddd0b1/bltad2a9a0d7d3b0e13/valorant.jpg", level: 2 },
    { name: "CS2", slug: "cs2", img: "https://cdn.akamai.steamstatic.com/steam/apps/730/header.jpg", level: 2 },
    { name: "Apex", slug: "apex", img: "https://cdn.akamai.steamstatic.com/steam/apps/1172470/header.jpg", level: 3 },
    { name: "Rainbow Six", slug: "r6", img: "https://cdn.akamai.steamstatic.com/steam/apps/359550/header.jpg", level: 3 },
    { name: "Overwatch 2", slug: "ow2", img: "https://cdn.akamai.steamstatic.com/steam/apps/2357570/header.jpg", level: 3 },
    { name: "ARK", slug: "ark", img: "https://cdn.akamai.steamstatic.com/steam/apps/346110/header.jpg", level: 4 },
    { name: "Rust", slug: "rust", img: "https://cdn.akamai.steamstatic.com/steam/apps/252490/header.jpg", level: 4 },
  ];

  const game = games.find(g => g.slug === gameSlug) || games[0];

  // 🖥️ هاردوير
  const cpus = ["i3", "i5", "i7", "Ryzen 3", "Ryzen 5", "Ryzen 7"];
  const gpus = ["GTX 750", "GTX 1050", "GTX 1650", "RTX 2060", "RTX 3060"];
  const rams = [4, 8, 16, 32];

  const qualities = ["Low", "Medium", "Ultra"];
  const resolutions = ["1080p", "1440p", "4K"];

  const [cpu, setCpu] = useState("");
  const [gpu, setGpu] = useState("");
  const [ram, setRam] = useState("");
  const [quality, setQuality] = useState("Medium");
  const [resolution, setResolution] = useState("1080p");
  const [result, setResult] = useState(null);

  // 🤖 AI حساب فريمات محترم
  const calcPower = () => {
    let score = 0;

    if (cpu.includes("i7") || cpu.includes("Ryzen 7")) score += 3;
    else if (cpu.includes("i5") || cpu.includes("Ryzen 5")) score += 2;
    else score += 1;

    if (gpu.includes("3060")) score += 4;
    else if (gpu.includes("2060")) score += 3;
    else if (gpu.includes("1650")) score += 2;
    else score += 1;

    if (ram >= 16) score += 3;
    else if (ram >= 8) score += 2;
    else score += 1;

    // تأثير دقة العرض
    if (resolution === "1440p") score -= 1;
    else if (resolution === "4K") score -= 2;

    // تأثير الجودة
    if (quality === "Ultra") score -= 2;
    else if (quality === "Medium") score -= 1;

    return Math.max(score, 1);
  };

  const checkGame = () => {
    if (!cpu || !gpu || !ram) return alert("اكتب المواصفات الأول 🔧");

    const score = calcPower();
    const fps = Math.max(20, score * 20 - game.level * 10);

    let status =
      fps > 60 ? "🔥 ممتاز"
      : fps > 35 ? "⚠ متوسط"
      : "❌ ضعيف";

    setResult({ fps, status });
  };

  return (
    <Box sx={{ p: 4, textAlign: "center" }}>
      {/* صورة اللعبة */}
      <img
        src={game.img}
        alt={game.name || "game image} 
        style={{ width: "380px", borderRadius: "12px" }}
      />

      <Typography variant="h4" mt={2}>
        {game.name}
      </Typography>

      {/* تغيير اللعبة من جوه الصفحة */}
      <Select
        value={game.slug}
        onChange={(e) => navigate(`/check/${e.target.value}`)}
        sx={{ mt: 3 }}
      >
        {games.map(g => (
          <MenuItem key={g.slug} value={g.slug}>
            {g.name}
          </MenuItem>
        ))}
      </Select>

      {/* اختيارات المواصفات */}
      <Box sx={{
        display: "flex",
        justifyContent: "center",
        gap: 2,
        mt: 4,
        flexWrap: "wrap"
      }}>
        <Select value={cpu} onChange={(e) => setCpu(e.target.value)} displayEmpty>
          <MenuItem value="">CPU</MenuItem>
          {cpus.map(c => <MenuItem key={c} value={c}>{c}</MenuItem>)}
        </Select>

        <Select value={gpu} onChange={(e) => setGpu(e.target.value)} displayEmpty>
          <MenuItem value="">GPU</MenuItem>
          {gpus.map(g => <MenuItem key={g} value={g}>{g}</MenuItem>)}
        </Select>

        <Select value={ram} onChange={(e) => setRam(e.target.value)} displayEmpty>
          <MenuItem value="">RAM</MenuItem>
          {rams.map(r => <MenuItem key={r} value={r}>{r} GB</MenuItem>)}
        </Select>

        <Select value={quality} onChange={(e) => setQuality(e.target.value)}>
          {qualities.map(q => <MenuItem key={q} value={q}>{q}</MenuItem>)}
        </Select>

        <Select value={resolution} onChange={(e) => setResolution(e.target.value)}>
          {resolutions.map(r => <MenuItem key={r} value={r}>{r}</MenuItem>)}
        </Select>
      </Box>

      {/* زرار الفحص */}
      <Button
        variant="contained"
        onClick={checkGame}
        sx={{ mt: 3 }}
      >
        Check
      </Button>

      {/* النتيجة */}
      {result && (
        <Card sx={{ mt: 4, p: 2, maxWidth: 420, mx: "auto" }}>
          <CardContent>
            <Typography variant="h5">{result.status}</Typography>
            <Typography>FPS: {result.fps}</Typography>

            <Box mt={3}>
              <Line
                data={{
                  labels: ["Low", "Medium", "Ultra"],
                  datasets: [{
                    label: "FPS",
                    data: [
                      result.fps + 20,
                      result.fps,
                      result.fps - 15
                    ],
                    borderWidth: 4,
                  }]
                }}
              />
            </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
}
