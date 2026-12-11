import java.awt.Color;
import java.awt.Graphics2D;
import java.awt.image.BufferedImage;
import java.io.File;
import javax.imageio.ImageIO;

/**
 * Compares native renders with the Figma baselines, same metric as the iOS check:
 * share of pixels, composited on white, whose RGB differs by more than 16/255.
 * Usage: java FidelityDiff.java <figma-dir> <render-dir>
 * A render matches a baseline when its file name contains the Figma node id (e.g. 4185-3779).
 */
public class FidelityDiff {
    public static void main(String[] args) throws Exception {
        File figmaDir = new File(args[0]);
        File[] renders = new File(args[1]).listFiles((d, n) -> n.endsWith(".png"));
        java.util.Arrays.sort(renders);
        for (File f : figmaDir.listFiles((d, n) -> n.endsWith(".png"))) {
            String id = f.getName().replace(".png", "");
            File r = null;
            for (File x : renders) if (x.getName().contains(id)) r = x;
            if (r == null) { System.out.println(id + " no render"); continue; }
            BufferedImage a = ImageIO.read(r), b = ImageIO.read(f);
            System.out.printf("%-11s native %dx%d  figma %dx%d  diff %.2f%%%n", id,
                a.getWidth(), a.getHeight(), b.getWidth(), b.getHeight(), diff(a, b));
        }
    }

    static BufferedImage flat(BufferedImage img, int w, int h) {
        BufferedImage o = new BufferedImage(w, h, BufferedImage.TYPE_INT_RGB);
        Graphics2D g = o.createGraphics();
        g.setColor(Color.WHITE); g.fillRect(0, 0, w, h); g.drawImage(img, 0, 0, null); g.dispose();
        return o;
    }

    static double diff(BufferedImage a, BufferedImage b) {
        int w = Math.max(a.getWidth(), b.getWidth()), h = Math.max(a.getHeight(), b.getHeight());
        BufferedImage fa = flat(a, w, h), fb = flat(b, w, h);
        int bad = 0;
        for (int y = 0; y < h; y++) for (int x = 0; x < w; x++) {
            int p = fa.getRGB(x, y), q = fb.getRGB(x, y);
            for (int s = 0; s <= 16; s += 8)
                if (Math.abs(((p >> s) & 255) - ((q >> s) & 255)) > 16) { bad++; break; }
        }
        return bad * 100.0 / (w * h);
    }
}
