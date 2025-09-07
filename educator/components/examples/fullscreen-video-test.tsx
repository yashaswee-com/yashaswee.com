"use client";

import HeroVideoDialog from "@/components/magicui/hero-video-dialog";

/**
 * Test component to demonstrate full-screen video functionality
 */
export function FullscreenVideoTest() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          Full-Screen Video Test
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Regular Modal */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">
              Regular Modal
            </h2>
            <p className="text-gray-600">
              This video opens in a regular modal with inside close button
            </p>
            <div className="aspect-video">
              <HeroVideoDialog
                videoSrc="https://www.youtube.com/embed/9bZkp7q19f0"
                thumbnailSrc="https://res.cloudinary.com/dmkku8emk/image/upload/v1756929830/sih-2_wiwoxz.png"
                thumbnailAlt="Smart India Hackathon 2024 Winner"
                fullScreen={false}
                closeButtonPosition="inside"
                animationStyle="from-center"
                className="h-full w-full"
              />
            </div>
          </div>

          {/* Full Screen Modal */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">
              Full Screen Modal
            </h2>
            <p className="text-gray-600">
              This video opens in full-screen mode with outside close button
            </p>
            <div className="aspect-video">
              <HeroVideoDialog
                videoSrc="https://www.youtube.com/embed/9bZkp7q19f0"
                thumbnailSrc="https://res.cloudinary.com/dmkku8emk/image/upload/v1756929900/aiu-anveshan_f2xdgb.png"
                thumbnailAlt="AIU Anveshan 2024 International Winner"
                fullScreen={true}
                closeButtonPosition="outside"
                animationStyle="from-center"
                className="h-full w-full"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">
            Instructions for Testing
          </h3>
          <div className="bg-white rounded-lg p-6 shadow-lg max-w-2xl mx-auto">
            <ul className="text-left space-y-2 text-gray-600">
              <li>• Click on the video thumbnails above to test both modes</li>
              <li>
                • <strong>Regular Modal:</strong> Video opens in a centered
                modal with close button inside
              </li>
              <li>
                • <strong>Full Screen Modal:</strong> Video takes entire
                viewport with close button outside
              </li>
              <li>
                • Press{" "}
                <kbd className="px-2 py-1 bg-gray-200 rounded">Escape</kbd> to
                close any video
              </li>
              <li>• Click outside the video area to close</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
