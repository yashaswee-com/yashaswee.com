"use client";

import HeroVideoDialog from "@/components/magicui/hero-video-dialog";

/**
 * Example component demonstrating different Hero Video Dialog configurations
 */
export function VideoDialogExamples() {
  return (
    <div className="space-y-8 p-8">
      <h2 className="text-2xl font-bold">Hero Video Dialog Examples</h2>

      {/* Full Screen with Outside Close Button */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">
          Full Screen with Outside Close Button
        </h3>
        <p className="text-sm text-muted-foreground">
          Perfect for hero sections and carousels where you want maximum
          immersion
        </p>
        <div className="max-w-md">
          <HeroVideoDialog
            videoSrc="https://www.youtube.com/embed/9bZkp7q19f0"
            thumbnailSrc="https://res.cloudinary.com/dmkku8emk/image/upload/v1756929830/sih-2_wiwoxz.png"
            thumbnailAlt="Smart India Hackathon 2024 Winner"
            fullScreen={true}
            closeButtonPosition="outside"
            animationStyle="from-center"
          />
        </div>
      </div>

      {/* Regular Modal with Inside Close Button */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">
          Regular Modal with Inside Close Button
        </h3>
        <p className="text-sm text-muted-foreground">
          Good for content sections where you want the close button within the
          video area
        </p>
        <div className="max-w-md">
          <HeroVideoDialog
            videoSrc="https://www.youtube.com/embed/9bZkp7q19f0"
            thumbnailSrc="https://res.cloudinary.com/dmkku8emk/image/upload/v1756929900/aiu-anveshan_f2xdgb.png"
            thumbnailAlt="AIU Anveshan 2024 International Winner"
            fullScreen={false}
            closeButtonPosition="inside"
            animationStyle="from-center"
          />
        </div>
      </div>

      {/* Different Animation Styles */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Different Animation Styles</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="text-sm font-medium mb-2">From Bottom</h4>
            <HeroVideoDialog
              videoSrc="https://www.youtube.com/embed/9bZkp7q19f0"
              thumbnailSrc="https://res.cloudinary.com/dmkku8emk/image/upload/v1756929898/100scholarship_jj2tn2.png"
              thumbnailAlt="Scholarship Achievement"
              fullScreen={false}
              closeButtonPosition="inside"
              animationStyle="from-bottom"
            />
          </div>
          <div>
            <h4 className="text-sm font-medium mb-2">Fade</h4>
            <HeroVideoDialog
              videoSrc="https://www.youtube.com/embed/9bZkp7q19f0"
              thumbnailSrc="https://res.cloudinary.com/dmkku8emk/image/upload/v1756888342/internnation_kzqoal.png"
              thumbnailAlt="International Representation"
              fullScreen={false}
              closeButtonPosition="inside"
              animationStyle="fade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
