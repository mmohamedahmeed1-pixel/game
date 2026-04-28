import React from "react";
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Games() {
  const navigate = useNavigate();

  const games = [
    { name: "GTA V", slug: "gtav", img: "https://cdn.akamai.steamstatic.com/steam/apps/271590/header.jpg" },
    { name: "Cyberpunk 2077", slug: "cyberpunk2077", img: "https://cdn.akamai.steamstatic.com/steam/apps/1091500/header.jpg" },
    { name: "Red Dead Redemption 2", slug: "rdr2", img: "https://cdn.akamai.steamstatic.com/steam/apps/1174180/header.jpg" },
    { name: "Elden Ring", slug: "eldenring", img: "https://cdn.akamai.steamstatic.com/steam/apps/1245620/header.jpg" },
    { name: "The Witcher 3", slug: "witcher3", img: "https://cdn.akamai.steamstatic.com/steam/apps/292030/header.jpg" },
    { name: "Resident Evil 4", slug: "re4", img: "https://cdn.akamai.steamstatic.com/steam/apps/2050650/header.jpg" },
    { name: "FIFA 23", slug: "fifa23", img: "https://cdn.akamai.steamstatic.com/steam/apps/1811260/header.jpg" },
    { name: "Call of Duty MW2", slug: "mw2", img: "https://cdn.akamai.steamstatic.com/steam/apps/1938090/header.jpg" },
    { name: "Battlefield 2042", slug: "bf2042", img: "https://cdn.akamai.steamstatic.com/steam/apps/1517290/header.jpg" },
    { name: "PUBG", slug: "pubg", img: "https://cdn.akamai.steamstatic.com/steam/apps/578080/header.jpg" },

    { name: "Fortnite", slug: "fortnite", img: "https://cdn2.unrealengine.com/fortnite-battle-royale-1920x1080-3c9c3a38bc87.jpg" },
    { name: "God of War", slug: "gow", img: "https://cdn.akamai.steamstatic.com/steam/apps/1593500/header.jpg" },
    { name: "Horizon Zero Dawn", slug: "hzd", img: "https://cdn.akamai.steamstatic.com/steam/apps/1151640/header.jpg" },
    { name: "Spider-Man Remastered", slug: "spiderman", img: "https://cdn.akamai.steamstatic.com/steam/apps/1817070/header.jpg" },
    { name: "Days Gone", slug: "daysgone", img: "https://cdn.akamai.steamstatic.com/steam/apps/1259420/header.jpg" },
    { name: "Far Cry 6", slug: "farcry6", img: "https://cdn.akamai.steamstatic.com/steam/apps/2369390/header.jpg" },
    { name: "Watch Dogs 2", slug: "wd2", img: "https://cdn.akamai.steamstatic.com/steam/apps/447040/header.jpg" },
    { name: "Need for Speed Heat", slug: "nfsheat", img: "https://cdn.akamai.steamstatic.com/steam/apps/1222680/header.jpg" },
    { name: "Forza Horizon 5", slug: "fh5", img: "https://cdn.akamai.steamstatic.com/steam/apps/1551360/header.jpg" },
    { name: "Dying Light 2", slug: "dyinglight2", img: "https://cdn.akamai.steamstatic.com/steam/apps/534380/header.jpg" },

    { name: "Minecraft", slug: "minecraft", img: "https://cdn.akamai.steamstatic.com/steam/apps/1789480/header.jpg" },
    { name: "Among Us", slug: "amongus", img: "https://cdn.akamai.steamstatic.com/steam/apps/945360/header.jpg" },
    { name: "Fall Guys", slug: "fallguys", img: "https://cdn.akamai.steamstatic.com/steam/apps/1097150/header.jpg" },
    { name: "Valorant", slug: "valorant", img: "https://images.contentstack.io/v3/assets/bltb6530b271fddd0b1/bltad2a9a0d7d3b0e13/valorant.jpg" },
    { name: "CS2", slug: "cs2", img: "https://cdn.akamai.steamstatic.com/steam/apps/730/header.jpg" },
    { name: "Apex Legends", slug: "apex", img: "https://cdn.akamai.steamstatic.com/steam/apps/1172470/header.jpg" },
    { name: "Rainbow Six Siege", slug: "r6", img: "https://cdn.akamai.steamstatic.com/steam/apps/359550/header.jpg" },
    { name: "Overwatch 2", slug: "ow2", img: "https://cdn.akamai.steamstatic.com/steam/apps/2357570/header.jpg" },
    { name: "ARK Survival", slug: "ark", img: "https://cdn.akamai.steamstatic.com/steam/apps/346110/header.jpg" },
    { name: "Rust", slug: "rust", img: "https://cdn.akamai.steamstatic.com/steam/apps/252490/header.jpg" }
  ];

  return (
    <Box sx={{ padding: "40px" }}>
      <Typography variant="h3" sx={{ mb: 4, textAlign: "center", fontWeight: "bold" }}>
        Choose Your Game 🎮
      </Typography>

      <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 4 }}>
        {games.map((game) => (
          <Card key={game.slug} sx={{ width: 260 }}>
            <CardMedia component="img" height="150" image={game.img} />
            <CardContent>
              <Typography variant="h6">{game.name}</Typography>

              <Button
                fullWidth
                variant="contained"
                sx={{ mt: 2 }}
                onClick={() => navigate(`/check/${game.slug}`)}
              >
                Check Now
              </Button>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}