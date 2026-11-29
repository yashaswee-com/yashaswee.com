import {
  forwardRef,
  type CSSProperties,
  type ComponentPropsWithoutRef,
} from "react";

export const iconPalette = {
  primary: {
    light: "#18181B",
    dark: "#FFFFFF",
  },
  secondary: "#2F88FF",
} as const;

const spriteUrl = "/icons/iconpark-sprite.svg";

type IconParkSymbol =
  | "AlarmClock"
  | "ApplicationMenu"
  | "ArrowLeft"
  | "ArrowRight"
  | "ArrowRightUp"
  | "BadgeTwo"
  | "Book"
  | "BookOpen"
  | "Briefcase"
  | "BrowserChrome"
  | "BuildingTwo"
  | "Calendar"
  | "Camera"
  | "Caution"
  | "Certificate"
  | "ChartHistogram"
  | "Check"
  | "CheckCorrect"
  | "Close"
  | "Code"
  | "Connection"
  | "CooperativeHandshake"
  | "Dashboard"
  | "Diamond"
  | "Down"
  | "Download"
  | "Figma"
  | "FileText"
  | "Github"
  | "Heart"
  | "Help"
  | "Home"
  | "Inbox"
  | "Keyboard"
  | "Leaf"
  | "Lightning"
  | "Link"
  | "LinkOut"
  | "ListCheckbox"
  | "Lock"
  | "Mail"
  | "MessageOne"
  | "Monitor"
  | "Moon"
  | "NewspaperFolding"
  | "People"
  | "PeopleSafe"
  | "Phone"
  | "Picture"
  | "Play"
  | "Refresh"
  | "Right"
  | "Rocket"
  | "Round"
  | "School"
  | "Search"
  | "Send"
  | "SettingTwo"
  | "Star"
  | "Sun"
  | "Sunny"
  | "Target"
  | "Text"
  | "Tips"
  | "Trophy"
  | "Up"
  | "User"
  | "UserBusiness"
  | "VolumeUp"
  | "Wifi";

export type IconProps = Omit<
  ComponentPropsWithoutRef<"svg">,
  "children" | "color"
> & {
  size?: number | string;
};

type IconStyle = CSSProperties & {
  "--icon-primary-light": string;
  "--icon-primary-dark": string;
  "--icon-secondary": string;
};

function createIcon(symbol: IconParkSymbol, displayName: string) {
  const Icon = forwardRef<SVGSVGElement, IconProps>(
    (
      { size = "1em", width, height, style, "aria-label": ariaLabel, ...props },
      ref
    ) => (
      <svg
        ref={ref}
        width={width ?? size}
        height={height ?? size}
        viewBox="0 0 48 48"
        fill="none"
        data-iconpark-icon
        aria-hidden={ariaLabel ? undefined : true}
        aria-label={ariaLabel}
        focusable="false"
        style={
          {
            "--icon-primary-light": iconPalette.primary.light,
            "--icon-primary-dark": iconPalette.primary.dark,
            "--icon-secondary": iconPalette.secondary,
            ...style,
          } as IconStyle
        }
        {...props}
      >
        <use href={`${spriteUrl}#${symbol}`} />
      </svg>
    )
  );

  Icon.displayName = displayName;
  return Icon;
}

/**
 * Low-level adapter for the current SVG sprite.
 * A different icon library only requires rebuilding the sprite and changing
 * the symbol values below; consumers keep using the stable exported names.
 */
export const iconRegistry = {
  Accessibility: createIcon("PeopleSafe", "Accessibility"),
  AlertCircle: createIcon("Caution", "AlertCircle"),
  AlertTriangle: createIcon("Caution", "AlertTriangle"),
  ArrowLeft: createIcon("ArrowLeft", "ArrowLeft"),
  ArrowRight: createIcon("ArrowRight", "ArrowRight"),
  ArrowUpRight: createIcon("ArrowRightUp", "ArrowUpRight"),
  Award: createIcon("BadgeTwo", "Award"),
  BadgeCheck: createIcon("CheckCorrect", "BadgeCheck"),
  BarChart3: createIcon("ChartHistogram", "BarChart3"),
  Book: createIcon("BookOpen", "Book"),
  Briefcase: createIcon("Briefcase", "Briefcase"),
  Building2: createIcon("BuildingTwo", "Building2"),
  Calendar: createIcon("Calendar", "Calendar"),
  Check: createIcon("Check", "Check"),
  ChevronDown: createIcon("Down", "ChevronDown"),
  ChevronRight: createIcon("Right", "ChevronRight"),
  ChevronUp: createIcon("Up", "ChevronUp"),
  Circle: createIcon("Round", "Circle"),
  Code: createIcon("Code", "Code"),
  Download: createIcon("Download", "Download"),
  ExternalLink: createIcon("LinkOut", "ExternalLink"),
  Figma: createIcon("Figma", "Figma"),
  FileText: createIcon("FileText", "FileText"),
  Gem: createIcon("Diamond", "Gem"),
  GraduationCap: createIcon("School", "GraduationCap"),
  Heart: createIcon("Heart", "Heart"),
  HeartHandshake: createIcon("CooperativeHandshake", "HeartHandshake"),
  HelpCircle: createIcon("Help", "HelpCircle"),
  Home: createIcon("Home", "Home"),
  Image: createIcon("Picture", "Image"),
  Inbox: createIcon("Inbox", "Inbox"),
  Keyboard: createIcon("Keyboard", "Keyboard"),
  LayoutDashboard: createIcon("Dashboard", "LayoutDashboard"),
  Leaf: createIcon("Leaf", "Leaf"),
  Lightbulb: createIcon("Tips", "Lightbulb"),
  ListChecks: createIcon("ListCheckbox", "ListChecks"),
  Lock: createIcon("Lock", "Lock"),
  Mail: createIcon("Mail", "Mail"),
  Menu: createIcon("ApplicationMenu", "Menu"),
  MessageSquare: createIcon("MessageOne", "MessageSquare"),
  Monitor: createIcon("Monitor", "Monitor"),
  Moon: createIcon("Moon", "Moon"),
  Newspaper: createIcon("NewspaperFolding", "Newspaper"),
  Play: createIcon("Play", "Play"),
  RefreshCw: createIcon("Refresh", "RefreshCw"),
  Search: createIcon("Search", "Search"),
  Settings2: createIcon("SettingTwo", "Settings2"),
  Star: createIcon("Star", "Star"),
  Sun: createIcon("Sun", "Sun"),
  SunDim: createIcon("Sunny", "SunDim"),
  Target: createIcon("Target", "Target"),
  Trophy: createIcon("Trophy", "Trophy"),
  Type: createIcon("Text", "Type"),
  User: createIcon("User", "User"),
  Users: createIcon("People", "Users"),
  Volume2: createIcon("VolumeUp", "Volume2"),
  Wifi: createIcon("Wifi", "Wifi"),
  X: createIcon("Close", "X"),
  Zap: createIcon("Lightning", "Zap"),
  FaAward: createIcon("BadgeTwo", "FaAward"),
  FaCamera: createIcon("Camera", "FaCamera"),
  FaCertificate: createIcon("Certificate", "FaCertificate"),
  FaChartBar: createIcon("ChartHistogram", "FaChartBar"),
  FaChrome: createIcon("BrowserChrome", "FaChrome"),
  FaClock: createIcon("AlarmClock", "FaClock"),
  FaCode: createIcon("Code", "FaCode"),
  FaCogs: createIcon("SettingTwo", "FaCogs"),
  FaComments: createIcon("MessageOne", "FaComments"),
  FaDownload: createIcon("Download", "FaDownload"),
  FaEnvelope: createIcon("Mail", "FaEnvelope"),
  FaGithub: createIcon("Github", "FaGithub"),
  FaGraduationCap: createIcon("School", "FaGraduationCap"),
  FaHeart: createIcon("Heart", "FaHeart"),
  FaHome: createIcon("Home", "FaHome"),
  FaLinkedin: createIcon("Link", "FaLinkedin"),
  FaLinkedinIn: createIcon("Link", "FaLinkedinIn"),
  FaMedium: createIcon("Book", "FaMedium"),
  FaNewspaper: createIcon("NewspaperFolding", "FaNewspaper"),
  FaPaperPlane: createIcon("Send", "FaPaperPlane"),
  FaPhone: createIcon("Phone", "FaPhone"),
  FaProjectDiagram: createIcon("Connection", "FaProjectDiagram"),
  FaQuestionCircle: createIcon("Help", "FaQuestionCircle"),
  FaStar: createIcon("Star", "FaStar"),
  FaTrophy: createIcon("Trophy", "FaTrophy"),
  FaUser: createIcon("User", "FaUser"),
  FaUsers: createIcon("People", "FaUsers"),
  FaUserTie: createIcon("UserBusiness", "FaUserTie"),
  RocketIcon: createIcon("Rocket", "RocketIcon"),
  StarIcon: createIcon("Star", "StarIcon"),
} as const;

export const {
  Accessibility,
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BarChart3,
  Book,
  Briefcase,
  Building2,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Circle,
  Code,
  Download,
  ExternalLink,
  Figma,
  FileText,
  Gem,
  GraduationCap,
  Heart,
  HeartHandshake,
  HelpCircle,
  Home,
  Image,
  Inbox,
  Keyboard,
  LayoutDashboard,
  Leaf,
  Lightbulb,
  ListChecks,
  Lock,
  Mail,
  Menu,
  MessageSquare,
  Monitor,
  Moon,
  Newspaper,
  Play,
  RefreshCw,
  Search,
  Settings2,
  Star,
  Sun,
  SunDim,
  Target,
  Trophy,
  Type,
  User,
  Users,
  Volume2,
  Wifi,
  X,
  Zap,
  FaAward,
  FaCamera,
  FaCertificate,
  FaChartBar,
  FaChrome,
  FaClock,
  FaCode,
  FaCogs,
  FaComments,
  FaDownload,
  FaEnvelope,
  FaGithub,
  FaGraduationCap,
  FaHeart,
  FaHome,
  FaLinkedin,
  FaLinkedinIn,
  FaMedium,
  FaNewspaper,
  FaPaperPlane,
  FaPhone,
  FaProjectDiagram,
  FaQuestionCircle,
  FaStar,
  FaTrophy,
  FaUser,
  FaUsers,
  FaUserTie,
  RocketIcon,
  StarIcon,
} = iconRegistry;
