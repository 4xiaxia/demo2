/**
 * Claymorphism Chat Wrapper
 *
 * 这个组件为SimpleChatPage添加Claymorphism主题皮肤
 * 完全不影响原有功能，只添加视觉增强
 */

import { SimpleChatPage } from "./SimpleChatPage";
import { Orb } from "@/components/ui/Orb";
import { useTheme } from "@/hooks/useTheme";
import { Sparkles, Palette } from "lucide-react";

export function ClayChatPage() {
  const { theme, toggleTheme } = useTheme();

  // 根据状态确定Orb的颜色
  const getOrbState = () => {
    // 这是一个简化版本，实际应该从SimpleChatPage获取真实状态
    return "idle";
  };

  return (
    <div className={theme === "clay" ? "clay-theme-active" : "original-theme-active"}>
      {/* Claymorphism Theme Wrapper */}
      {theme === "clay" ? (
        <div className="min-h-screen clay-theme-wrapper">
          {/* Pastel background */}
          <div className="fixed inset-0 -z-10">
            <div className="absolute inset-0 bg-gradient-to-br from-rose-100 via-purple-100 to-blue-100" />
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-pink-200/20 via-purple-200/20 to-blue-200/20 rounded-full blur-3xl" />
          </div>

          {/* Animated Orb Background */}
          <div className="fixed top-1/4 right-1/4 -z-10">
            <Orb state={getOrbState()} />
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="fixed top-4 right-4 z-50 clay-button p-3 group"
            title="切换主题"
          >
            <div className="flex items-center gap-2">
              <Palette className="w-5 h-5 text-purple-500 group-hover:text-purple-600 transition-colors" />
              <span className="text-sm font-medium text-gray-600 group-hover:text-gray-800 transition-colors">
                {theme === "clay" ? "Clay主题" : "默认主题"}
              </span>
            </div>
          </button>

          {/* Decorative Elements */}
          <div className="fixed bottom-8 left-8 z-10 opacity-60">
            <div className="flex items-center gap-2 text-purple-400 text-sm">
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span>Claymorphism Style</span>
            </div>
          </div>

          {/* Main Content - Card Style */}
          <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
            <div className="clay-chat-card">
              <SimpleChatPage />
            </div>
          </div>

          {/* Additional Clay Decorations */}
          <div className="fixed top-1/3 left-8 w-24 h-24 bg-gradient-to-br from-pink-200/40 to-purple-200/40 rounded-full blur-xl animate-float" />
          <div className="fixed bottom-1/3 right-8 w-32 h-32 bg-gradient-to-br from-blue-200/40 to-cyan-200/40 rounded-full blur-xl animate-float-delayed" />
        </div>
      ) : (
        /* Original Theme */
        <SimpleChatPage />
      )}

      {/* Theme Switcher Toast (only shows when switching) */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }

        @keyframes float-delayed {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-5deg); }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
          animation-delay: 2s;
        }

        .clay-theme-active {
          min-height: 100vh;
        }

        .clay-theme-active .bg-gradient-to-br {
          background: none !important;
        }

        /* 🎨 Play-Doh Style Buttons for Clay Theme */
        .clay-theme-active .rounded-full {
          border-radius: 9999px !important;
        }

        /* 语音/文字模式切换按钮 - 培乐多粘土风格 */
        .clay-theme-active .flex.justify-center.gap-4.mt-2 button {
          padding: 8px 16px !important;
          font-size: 14px !important;
          font-weight: 600 !important;
          border-radius: 25px !important;
          border: 3px solid rgba(255, 255, 255, 0.8) !important;
          box-shadow:
            4px 4px 0 rgba(0, 0, 0, 0.15) !important,
            inset 2px 2px 4px rgba(255, 255, 255, 0.5) !important,
            inset -2px -2px 4px rgba(0, 0, 0, 0.1) !important;
          transition: all 0.2s ease !important;
        }

        /* 文字模式按钮 - 蓝色粘土 */
        .clay-theme-active .flex.justify-center.gap-4.mt-2 button:first-child {
          background: linear-gradient(145deg, #60A5FA, #3B82F6) !important;
          color: white !important;
        }

        .clay-theme-active .flex.justify-center.gap-4.mt-2 button:first-child:hover {
          transform: translateY(-2px);
          box-shadow:
            6px 6px 0 rgba(0, 0, 0, 0.15) !important,
            inset 2px 2px 4px rgba(255, 255, 255, 0.5) !important,
            inset -2px -2px 4px rgba(0, 0, 0, 0.1) !important;
        }

        /* 语音模式激活状态 - 紫色粘土 */
        .clay-theme-active .flex.justify-center.gap-4.mt-2 button.bg-purple-500 {
          background: linear-gradient(145deg, #A855F7, #7C3AED) !important;
          color: white !important;
        }

        /* 语音播报按钮 - 粉色粘土 */
        .clay-theme-active .flex.justify-center.gap-4.mt-2 button:nth-child(2) {
          background: linear-gradient(145deg, #F472B6, #EC4899) !important;
          color: white !important;
        }

        .clay-theme-active .flex.justify-center.gap-4.mt-2 button:nth-child(2):hover {
          transform: translateY(-2px);
          box-shadow:
            6px 6px 0 rgba(0, 0, 0, 0.15) !important,
            inset 2px 2px 4px rgba(255, 255, 255, 0.5) !important,
            inset -2px -2px 4px rgba(0, 0, 0, 0.1) !important;
        }

        /* 语音播报开启状态 - 绿色粘土 */
        .clay-theme-active .flex.justify-center.gap-4.mt-2 button.bg-green-500 {
          background: linear-gradient(145deg, #34D399, #10B981) !important;
          color: white !important;
        }

        /* 未激活状态的按钮 - 浅色粘土 */
        .clay-theme-active .flex.justify-center.gap-4.mt-2 button[class*="bg-white/20"] {
          background: linear-gradient(145deg, rgba(255, 255, 255, 0.95), rgba(240, 240, 255, 0.85)) !important;
          color: #374151 !important;
          border-color: rgba(255, 255, 255, 1) !important;
        }

        .clay-theme-active .flex.justify-center.gap-4.mt-2 button[class*="bg-white/20"]:hover {
          background: linear-gradient(145deg, rgba(255, 255, 255, 1), rgba(250, 250, 255, 0.95)) !important;
          transform: translateY(-2px);
        }

        /* 🎤 录音按钮 - 红色粘土 */
        .clay-theme-active button.bg-red-500,
        .clay-theme-active button[class*="bg-red-500"] {
          background: linear-gradient(145deg, #F87171, #EF4444) !important;
          border: 3px solid rgba(255, 255, 255, 0.8) !important;
          box-shadow:
            4px 4px 0 rgba(0, 0, 0, 0.2) !important,
            inset 2px 2px 4px rgba(255, 255, 255, 0.3) !important,
            inset -2px -2px 4px rgba(0, 0, 0, 0.1) !important;
        }

        /* 发送按钮 - 蓝色粘土 */
        .clay-theme-active button.bg-blue-500,
        .clay-theme-active button[class*="bg-blue-500 hover:bg-blue-600"] {
          background: linear-gradient(145deg, #60A5FA, #3B82F6) !important;
          border: 3px solid rgba(255, 255, 255, 0.8) !important;
          box-shadow:
            4px 4px 0 rgba(0, 0, 0, 0.15) !important,
            inset 2px 2px 4px rgba(255, 255, 255, 0.3) !important,
            inset -2px -2px 4px rgba(0, 0, 0, 0.1) !important;
        }

        .clay-theme-active button.bg-blue-500:hover {
          transform: translateY(-2px);
          box-shadow:
            6px 6px 0 rgba(0, 0, 0, 0.15) !important,
            inset 2px 2px 4px rgba(255, 255, 255, 0.3) !important,
            inset -2px -2px 4px rgba(0, 0, 0, 0.1) !important;
        }

        /* 🎵 语音播报图标按钮 - 紫色粘土 */
        .clay-theme-active .bg-purple-500.hover\:bg-purple-600 {
          background: linear-gradient(145deg, #A855F7, #7C3AED) !important;
          border: 3px solid rgba(255, 255, 255, 0.8) !important;
          box-shadow:
            4px 4px 0 rgba(0, 0, 0, 0.15) !important,
            inset 2px 2px 4px rgba(255, 255, 255, 0.3) !important,
            inset -2px -2px 4px rgba(0, 0, 0, 0.1) !important;
        }

        /* 输入框美化 */
        .clay-theme-active input[type="text"],
        .clay-theme-active input {
          background: rgba(255, 255, 255, 0.9) !important;
          border: 3px solid rgba(255, 255, 255, 0.8) !important;
          border-radius: 20px !important;
          box-shadow:
            inset 3px 3px 6px rgba(167, 210, 243, 0.3),
            inset -3px -3px 6px rgba(255, 255, 255, 0.8) !important;
        }

        .clay-theme-active input[type="text"]:focus {
          border-color: #A855F7 !important;
          box-shadow:
            inset 3px 3px 6px rgba(167, 210, 243, 0.3),
            inset -3px -3px 6px rgba(255, 255, 255, 0.8),
            0 0 0 3px rgba(168, 85, 247, 0.2) !important;
        }

        /* 🎴 Clay Chat Card */
        .clay-chat-card {
          width: 100%;
          max-width: 480px;
          min-height: 700px;
          background: linear-gradient(145deg, rgba(255, 255, 255, 0.95), rgba(248, 250, 252, 0.9));
          border-radius: 32px !important;
          border: 4px solid rgba(255, 255, 255, 0.9);
          box-shadow:
            12px 12px 40px rgba(167, 210, 243, 0.4) !important,
            -12px -12px 40px rgba(255, 255, 255, 0.95) !important,
            inset 0 0 0 2px rgba(255, 255, 255, 0.5) !important;
          overflow: hidden;
        }

        /* 卡片头部 */
        .clay-chat-card .h-screen {
          height: auto !important;
          min-height: 700px !important;
        }

        /* 卡片内的背景覆盖 */
        .clay-chat-card .bg-gradient-to-br {
          background: linear-gradient(180deg,
            rgba(255, 255, 255, 0.98) 0%,
            rgba(248, 250, 252, 0.95) 50%,
            rgba(240, 245, 255, 0.98) 100%
          ) !important;
        }

        /* 消息气泡美化 */
        .clay-chat-card .bg-blue-500.text-white {
          background: linear-gradient(145deg, #60A5FA, #3B82F6) !important;
          border-radius: 20px !important;
          border: 2px solid rgba(255, 255, 255, 0.6) !important;
          box-shadow:
            4px 4px 0 rgba(59, 130, 246, 0.3) !important,
            inset 2px 2px 4px rgba(255, 255, 255, 0.3) !important;
        }

        .clay-chat-card .bg-white\\/90.text-gray-800 {
          background: linear-gradient(145deg, rgba(255, 255, 255, 0.98), rgba(248, 250, 252, 0.95)) !important;
          border-radius: 20px !important;
          border: 2px solid rgba(255, 255, 255, 0.8) !important;
          box-shadow:
            4px 4px 0 rgba(167, 210, 243, 0.2) !important,
            inset 2px 2px 4px rgba(255, 255, 255, 0.8) !important;
        }

        /* 输入区域 */
        .clay-chat-card .bg-white\\/10.backdrop-blur {
          background: linear-gradient(180deg,
            rgba(255, 255, 255, 0.1) 0%,
            rgba(248, 250, 252, 0.15) 100%
          ) !important;
          border-top: 2px solid rgba(255, 255, 255, 0.5) !important;
          border-radius: 0 0 28px 28px !important;
        }

        /* 卡片装饰 - 顶部 */
        .clay-chat-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 8px;
          background: linear-gradient(90deg,
            #60A5FA 0%, #A855F7 25%, #F472B6 50%, #34D399 75%, #60A5FA 100%
          );
          background-size: 200% 100%;
          animation: gradient-slide 4s linear infinite;
        }

        @keyframes gradient-slide {
          0% { background-position: 0% 0%; }
          100% { background-position: 200% 0%; }
        }

        /* 装饰角标 */
        .clay-chat-card::after {
          content: '✨';
          position: absolute;
          top: 16px;
          right: 20px;
          font-size: 20px;
          filter: drop-shadow(2px 2px 4px rgba(167, 210, 243, 0.5));
        }
      `}</style>
    </div>
  );
}

export default ClayChatPage;
