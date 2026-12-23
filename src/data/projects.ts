export type ProjectScreenshot = {
  src: string;
  alt: string;
  label: string;
  caption: string;
};

export type ProjectInfo = {
  title: string;
  image: string;
  imageAlt: string;
  video?: string;
  screenshots?: [ProjectScreenshot, ...ProjectScreenshot[]];
  subtitle: string;
  description: string;
  preAI?: boolean;
  buttons: { label: string; ref: string; isSource?: boolean }[];
  footer: string[];
  aiTaglineIndex: number;
};

const imageReplacerOverview = {
  src: "/projects/image-replacer/asset-selection.png",
  alt: "Sanity Image Replacer with side-by-side asset browsers and a Font Awesome icon picker button",
  label: "Select assets",
  caption:
    "Choose an image to replace, then select another asset or a Font Awesome icon.",
};

export const projects: Omit<ProjectInfo, "aiTaglineIndex">[] = [
  {
    title: "Sanity Image Replacer",
    image: imageReplacerOverview.src,
    imageAlt: imageReplacerOverview.alt,
    screenshots: [
      imageReplacerOverview,
      {
        src: "/projects/image-replacer/change-preview.png",
        alt: "Before-and-after assets above a preview listing two affected draft documents",
        label: "Preview changes",
        caption:
          "Review which documents and references will change before saving the replacement.",
      },
      {
        src: "/projects/image-replacer/exported-report.png",
        alt: "Exported HTML report with before-and-after icons, document and reference counts, and replacement statuses",
        label: "Review the export",
        caption:
          "Export an HTML report of replacements, affected references, and their outcomes.",
      },
    ],
    subtitle: "Internal Tool",
    description:
      "Built an internal Sanity tool to replace images in bulk with another asset, a new upload, or a Font Awesome icon. Editors can preview affected documents before saving changes and export a report of what changed.",

    preAI: false,
    buttons: [],
    footer: ["Sanity CMS", "Sanity App SDK", "React", "TypeScript"],
  },
  {
    title: "Spend Optimization Grader",
    image: "/projects/spend-op-preview.jpg",
    imageAlt: "Interactive expense management quiz interface",
    video: "/projects/som-grader-vid.mp4",
    subtitle: "Interactive Quiz",
    description:
      "Designed with the internal graphics team, this animated React quiz assesses a company's expense management automation and uses playful interactions to encourage engagement.",

    preAI: true,
    buttons: [
      { label: "View live site", ref: "https://spend-op-grader.vercel.app/" },
    ],
    footer: ["React", " Framer Motion", "Sass", "Illustrator"],
  },
  {
    title: "Spend Management Trends Report",
    image: "/projects/spend-trends-report.png",
    imageAlt: "Animated charts from the Spend Management Trends Report",
    subtitle: "Animated Infographic",
    description:
      "Based on a static infographic, this interactive version was hand-coded to match the design. Built on a reusable, composable component architecture: animated graphs and charts designed to be reused across releases. Was intended to become an annual release.",
    buttons: [
      {
        label: "View live site",
        ref: "https://www.emburse.com/insights/2023-spend-management-trends-report",
      },
    ],
    preAI: true,
    footer: ["React", "Framer Motion", "SVG", "Sass"],
  },
  {
    title: "Emburse Spend ROI Calculator",
    image: "/projects/spend-roi.png",
    imageAlt: "Emburse Spend ROI Calculator interface",
    subtitle: "Calculator",
    description:
      "Turned a sales team's manual spreadsheet into an original, self-serve calculator. The high-visibility page grew organic search traffic and ranked 15th in Google for 'ROI Calculator' in 2024.",
    buttons: [
      {
        label: "View live site",
        ref: "https://www.emburse.com/products/spend/return-on-investment-calculator",
      },
    ],
    preAI: true,
    footer: ["React", "CSS Animations", "Sass"],
  },
  {
    title: "SpendSmart Category Insights",
    image: "/projects/spendsmart-header.png",
    imageAlt: "Interactive SpendSmart category insights infographic",
    subtitle: "Animated Infographic",
    description:
      "Interactive infographic with attention grabbing custom animations! Based on a static infographic, I carved out individual vector elements and animated them to create a more engaging experience.",
    buttons: [
      {
        label: "View live site",
        ref: "https://www.emburse.com/learn/spendsmart-2022",
      },
    ],
    preAI: true,
    footer: ["anime.js", "ScrollMagic", "JavaScript", "SVG", "Sass"],
  },
  // {
  //     "isDisabled": true,
  //     "title": "Animated Infographic",
  //     "image": "/projects/craziest.png",
  //     "imageAlt": "project screenshot",
  //     "subtitle": "Website",
  //     "description": "Another successful interactive infographic! Handcoded based on static infographic design",
  //     "buttons": [
  //         {
  //             "label": "View live site",
  //             "ref": "https://www.emburse.com/learn/craziest-expenses-2021"
  //         },
  //         {
  //             "label": "Source code",
  //             "ref": "https://github.com/weytools/Craziest-Expenses-2021",
  //             "isSource": true
  //         }

  //     ],
  //     "footer": ['anime.js', 'currency.js', 'JavaScript', 'SVG', 'CSS']
  // },
  // {
  //     "title": "AP Automation ROI Calculator",
  //     "image": "/projects/ap-roi-calc.png",
  //     "imageAlt": "project screenshot",
  //     "subtitle": "Calculator",
  //     "description": "Collaboration with demand gen team to create an engaging form. Captures user data for nurture campaigns and sales funnel",
  //     "buttons": [
  //         {
  //             "label": "View live site",
  //             "ref": "https://www.emburse.com/solutions/ap-roi-calculator"
  //         },
  //         {
  //             "label": "Source code",
  //             "ref": "https://github.com/weytools/ROI-Calculator",
  //             "isSource": true
  //         }

  //     ],
  //     "footer": ['jQuery', 'Marketo', 'CSS']
  // },
  // {
  //     "title": "Cat Simulator",
  //     "image": "images/react-v2-small.png",
  //     "imageAlt": "project screenshot",
  //     "subtitle": "React App",
  //     "description": "Randomly generated cats with depleting needs and button interactions!",
  //     "buttons": [
  //         {
  //             "label": "Launch app",
  //             "ref": "./react.html"
  //         },
  //         {
  //             "label": "Source code",
  //             "ref": "https://github.com/weytools/react-cat-sim",
  //             "isSource": true
  //         }

  //     ],
  //     "footer": ['React', 'JSX', 'API', 'Boostrap', 'Sass']
  // },
  // {
  //     "title": "ROI Calculator",
  //     "image": "/projects/roi-calc.png",
  //     "imageAlt": "project screenshot",
  //     "subtitle": "Website",
  //     "description": "Collaboration with demand gen team to create an engaging form with high fill rates. Captures user data for nurture campaigns and sales funnel",
  //     "buttons": [
  //         {
  //             "label": "View live site",
  //             "ref": "https://www.emburse.com/solutions/roi-calculator"
  //         },
  //         {
  //             "label": "Source code",
  //             "ref": "https://github.com/weytools/ROI-Calculator",
  //             "isSource": true
  //         }

  //     ],
  //     "footer": ['jQuery', 'Marketo', 'API', 'CSS'],
  //     "isDisabled": true
  // },
  {
    title: "BLITS",
    image: "/projects/blits-cover.jpg",
    imageAlt: "BLITS manufacturing audit system interface",
    subtitle: "Desktop App",
    description:
      "Normalized relational database and multi-user GUI that replaced a manual paper audit system in a bowling lane manufacturing plant. Owned the full lifecycle from data modeling to deployment, with extra tooling and custom calculators.",
    buttons: [
      {
        label: "Training Video",
        ref: "https://youtu.be/7Pq6wX2p1J8",
        isSource: false,
      },
    ],
    preAI: true,
    footer: ["WinForms", "VB", "SQL", "WinAPI", "Batch"],
  },
  // {
  //     "title": "Packing Slip Barcoder",
  //     "image": "images/barcoder-black.jpg",
  //     "imageAlt": "project screenshot",
  //     "subtitle": " Desktop App",
  //     "description": "Lightweight utility for barcoding user input into an existing PDF",
  //     "buttons": [
  //         {
  //             "isModal": true,
  //             "modalTarget": "#barcoderModal",
  //             "label": "</i>Image Gallery"
  //         },
  //         {
  //             "label": "Source code",
  //             "ref": "https://github.com/weytools/Lane-Pack-Barcoder",
  //             "isSource": true
  //         }

  //     ],
  //     "footer": ['.NET', 'C#', 'WPF', 'XAML', 'iText Library']
  // },
  // {
  //     "title": "Urban Leaf",
  //     "image": "images/urban-leaf.png",
  //     "imageAlt": "project screenshot",
  //     "subtitle": "Company site",
  //     "description": "Company site with full e-commerce functionality!",
  //     "buttons": [
  //         {
  //             "label": "View live site",
  //             "ref": "https://urbanleafmaine.com/"
  //         },
  //         {
  //             "label": "<i class=\"far fa-times-circle mr-2\"></i>Private source",
  //             "ref": "#",
  //             "isSource": false,
  //             "isDisabled": true
  //         }

  //     ],
  //     "footer": "ShopKeep, Authorize.Net, HTML, CSS",
  //     "isDisabled": true
  // }
];
