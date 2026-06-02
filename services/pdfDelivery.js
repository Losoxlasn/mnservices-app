import fs from "fs";
import path from "path";

export function getPDF(niche = "A") {
  const filePath = path.resolve(`deliveries/niche${niche}.pdf`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  return filePath;
}
