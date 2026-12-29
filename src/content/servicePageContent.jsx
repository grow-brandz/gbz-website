import zamZamLogo from "../assets/brands/zam-zam.png";
import rioGrandeLogo from "../assets/brands/rio-grande.png";
import earsLogoImage from "../assets/brands/ears-lovingly.png";
import dripLogo from "../assets/brands/drip.png";
import veeVeeLogo from "../assets/brands/vee-vee.png";
import amazonLogo from "../assets/img/amazon.png";
import flipkartLogo from "../assets/img/flipkart.png";
import meeshoLogo from "../assets/img/meesho.png";
import myntraLogo from "../assets/img/myntra.png";
import ajioLogo from "../assets/img/ajio.png";
import nykaaLogo from "../assets/img/nykaa.png";
import jiomartLogo from "../assets/img/jiomart.png";
import snapdealLogo from "../assets/img/snapdeal.png";
import fashionHero from "../assets/img/ecommerce/fashion-hero.jpg";
import productListing from "../assets/img/ecommerce/product-listing.jpg";
import checkoutMobile from "../assets/img/ecommerce/checkout-mobile.jpg";
import razorpayLogo from "../assets/img/razorpay.png";
import paytmLogo from "../assets/img/paytm.png";
import cashfreeLogo from "../assets/img/cashfree.png";
import shiprocketLogo from "../assets/img/shiprocket.png";
import googlepayLogo from "../assets/img/googlepay.png";
import payuLogo from "../assets/img/payu.png";
import metaReadsAds from "../assets/img/meta/meta-reads-ads.jpg";
import fewerAdSets from "../assets/img/meta/fewer-ad-sets.jpg";
import advantageDefault from "../assets/img/meta/advantage-default.jpg";

function loadD2cPerformance() {
const reasons = [
  {
    title: "D2C is our focus, not a side service",
    text: "GrowBrandz understands the realities of ecommerce, from acquisition costs and product margins to repeat purchases and returns. Our approach is built around the challenges D2C founders face every day.",
  },
  {
    title: "Focused on sales, not metrics",
    text: "Clicks and impressions don't pay the bills. We focus on orders, customer acquisition costs, and the numbers that help you understand whether your marketing is working.",
  },
  {
    title: "Unique brand, unique strategy",
    text: "Whether you're launching your first campaign or scaling existing sales, we build your growth plan around your budget, past performance, and business goals.",
  },
];

const stats = [
  {
    figure: "5x",
    title: "Market growth",
    text: "India's D2C market could grow about fivefold by 2030.",
  },
  {
    figure: "3x",
    title: "Faster growth",
    text: "D2C is projected to grow nearly three times faster than traditional online marketplaces.",
  },
  {
    figure: "2 in 3",
    title: "Orders from smaller cities",
    text: "Nearly two-thirds of new D2C orders came from Tier 2 and Tier 3 cities.",
  },
];

const services = [
  {
    title: "Meta ads",
    text: "Reach new customers on Facebook and Instagram with targeted campaigns, product ads, and retargeting.",
    points: [
      "Find new customers who are likely to buy",
      "Show relevant products through catalogue ads",
      "Bring back visitors who left without buying",
      "Test audiences, creatives, and placements to improve results",
    ],
    button: "Explore Meta ads",
    to: "/meta-ads-agency",
  },
  {
    title: "Google ads",
    text: "Reach shoppers across Google Search, Shopping, and YouTube with campaigns focused on bringing the right traffic to your store.",
    points: [
      "Show ads when shoppers search for your products",
      "Display products with prices through Google Shopping",
      "Reach potential customers through YouTube ads",
      "Reconnect with visitors who left without buying",
    ],
    button: "Explore Google ads",
    to: "/google-ads-agency",
  },
  {
    title: "Email and WhatsApp marketing",
    text: "Turn first-time buyers into repeat customers with timely messages, useful updates, and offers that bring them back.",
    points: [
      "Welcome new subscribers and introduce your brand",
      "Remind shoppers about items left in their cart",
      "Send order updates and back-in-stock alerts",
      "Re-engage past customers with relevant offers",
    ],
    button: "Explore D2C WhatsApp marketing",
    to: "/d2c-whatsapp-marketing",
  },
  {
    title: "Ad creative",
    text: "Create scroll-stopping ads with product videos, creator content, and fresh ideas tested to find what gets people buying.",
    points: [
      "Create product photos, videos, and UGC-style ads",
      "Test different hooks, messages, and offers",
      "Develop new ad variations with AI-assisted workflows",
      "Refresh creatives regularly to reduce ad fatigue",
    ],
    button: "Explore D2C product photography",
  },
  {
    title: "Storefront improvements",
    text: "Make shopping easier and help more visitors complete their purchase before increasing your ad spend.",
    points: [
      "Improve landing pages and product pages",
      "Make your storefront faster and easier to navigate",
      "Test offers, bundles, and trust-building elements",
      "Simplify checkout, payment, and delivery options",
    ],
    button: "Explore Shopify development",
  },
  {
    title: "Tracking and reporting",
    text: "See which campaigns bring in orders and understand how your marketing spend contributes to store sales.",
    points: [
      "Set up Meta and Google conversion tracking",
      "Compare store orders with ad platform reporting",
      "Track cost per order and return on ad spend",
      "Improve tracking data so ad platforms can optimize campaigns",
    ],
    button: "Explore tracking and reporting",
  },
];

const steps = [
  {
    title: "Let's figure out what's holding you back",
    text: "If you are launching your first D2C product or struggling to grow beyond your current sales, GrowBrandz starts by understanding your business and what you need next.",
  },
  {
    title: "Set goals that make sense for your business",
    text: "At GrowBrandz, we plan around your budget, product margins, and sales targets, so you know what you're working towards before you invest more.",
  },
  {
    title: "Give customers more reasons to buy",
    text: "We help you improve your offers, product pages, and buying experience, so shoppers have fewer reasons to leave and more reasons to choose your brand.",
  },
  {
    title: "Reach the people most likely to buy",
    text: "GrowBrandz brings together campaign strategy, creatives, and customer targeting to help your products reach the right audience and turn interest into orders.",
  },
  {
    title: "Turn what works into your next growth opportunity",
    text: "As your brand gets more orders and customer data, we use those learnings to make better decisions, improve performance, and help you move towards your next milestone.",
  },
];

const categories = [
  {
    title: "FMCG & Consumer Brands",
    text: "Growing direct sales through video marketing, product offers, and customer retention.",
    icon: "bag",
  },
  {
    title: "Food & Beverage",
    text: "Driving repeat orders through social media, subscriptions, and seasonal offers.",
    icon: "cup",
  },
  {
    title: "Health & Wellness",
    text: "Building trust while driving customer acquisition and repeat purchases.",
    icon: "heart",
  },
  {
    title: "Fashion & Apparel",
    text: "Creative-led campaigns that sell new collections and trends.",
    icon: "hanger",
  },
  {
    title: "Lifestyle & Consumer Products",
    text: "Turning product discovery into purchases through compelling creatives and targeted campaigns.",
    icon: "spark",
  },
];

const brands = [
  { name: "Zam Zam", logo: zamZamLogo },
  { name: "Rio Grande", logo: rioGrandeLogo },
  { name: "Ears Lovingly", logo: earsLogoImage },
  { name: "Drip", logo: dripLogo },
  { name: "Vee Vee", logo: veeVeeLogo },
];

const faqs = [
  {
    question: "What does GrowBrandz will do for D2C Brands??",
    answer:
      "GrowBrandz is an end-to-end D2C marketing agency that helps brands grow their online business. From market research and product photography to website development, social media marketing, ad management, and retargeting, we provide complete marketing solutions to help D2C brands increase sales and generate revenue.",
  },
  {
    question: "How long does it take to see results?",
    answer:
      "Early signals often show in 4 to 6 weeks. Steady growth takes longer because ad platforms need time to learn who buys from you.",
  },
  {
    question: "How much should I spend on D2C Meta ads each month?",
    answer:
      "Enough to get steady orders. Meta's ad system needs around 50 results a week for each ad set to settle, so your budget depends on what an order costs you. We work out the number after reviewing yours.",
  },
  {
    question: "What is the difference between D2C marketing and ecommerce marketing?",
    answer:
      "D2C marketing sells your own products from your own store. Ecommerce marketing is wider and also covers marketplaces like Amazon, Flipkart, and Meesho.",
  },
  {
    question: "How much does D2C marketing cost in India?",
    answer:
      "Marketing for D2C brands has two costs: your ad spend, which you pay to Meta and Google, and our agency fee. Our fee depends on the work you need, and we share a clear quote after the first call.",
  },
 
];

const d2cPerformanceMarketingContent = {
  path: "/d2c-performance-marketing",
  pageClass: "d2cPage",
  seo: {
    title: "D2C Performance Marketing Agency | GrowBrandz",
    description: "GrowBrandz helps D2C brands scale profitably with smarter ads and higher conversion rates, turning ad spend into measurable growth.",
  },
  faqTitle: "Questions D2C founders ask us",
  faqs: faqs,
  reasons,
  stats,
  services,
  steps,
  categories,
  brands,
};
  return d2cPerformanceMarketingContent;
}

function loadD2cWhatsapp() {
const brands = [
  { name: "Zam Zam", logo: zamZamLogo },
  { name: "Rio Grande", logo: rioGrandeLogo },
  { name: "Ears Lovingly", logo: earsLogoImage },
  { name: "Drip", logo: dripLogo },
  { name: "Vee Vee", logo: veeVeeLogo },
];

const reasons = [
  {
    title: "We write messages your customers want to read",
    text: "Each message is written in your brand's voice and asks for one clear action, such as finishing a purchase or reordering a favourite product. We keep the words simple, so customers understand your message at a glance.",
  },
  {
    title: "We send the right message at the right time",
    text: "We group your customers by what they have bought and how often they shop with you. A first-time buyer and a loyal customer then get different messages, each sent when it is most likely to be useful.",
  },
  {
    title: "We keep your WhatsApp account safe",
    text: "WhatsApp can limit accounts that send messages people do not want. We message only customers who have agreed to hear from you and keep the volume sensible, so your account stays in good standing.",
  },
];

const examples = [
  {
    title: "Cart reminder",
    chat: "Hi Priya, your Vitamin C Face Serum is still waiting in your cart. Complete your order whenever you're ready: https://glowcare.in/products/vitamin-c-face-serum",
    result: "Brings back shoppers who got distracted before paying.",
    text: "Your Vitamin C Face Serum is still waiting in your cart. Complete your order whenever you're ready.",
    product: "Vitamin C Face Serum",
    detail: "Still waiting in your cart",
    action: "Go to Checkout",
    note: "Your cart is waiting.",
    time: "10:24 AM",
    link: "glowcare.in/products/vitamin-c-face-serum",
  },
  {
    title: "Order update",
    chat: "Hi Priya, your order #GC10245 has been shipped. Your GlowCare Vitamin C Face Serum should reach you by November 8. Track it here: https://glowcare.in/track/GC10245",
    result: "Keeps customers informed after they buy.",
    text: "Your order #GC10245 has been shipped. Your GlowCare Vitamin C Face Serum should reach you by November 8.",
    product: "Vitamin C Face Serum",
    detail: "Order #GC10245",
    action: "Track order",
    note: "Should reach you by November 8.",
    time: "4:12 PM",
    link: "glowcare.in/track/GC10245",
  },
  {
    title: "Reorder reminder",
    chat: "Hi Priya, it's been a month since you ordered your GlowCare Vitamin C Face Serum. Running low? Get your next bottle here: https://glowcare.in/products/vitamin-c-face-serum",
    result: "Reminds customers when it is time to buy again.",
    text: "It's been a month since you ordered your GlowCare Vitamin C Face Serum. Running low?",
    product: "Vitamin C Face Serum",
    detail: "Time for the next bottle",
    action: "Order again",
    note: "Running low?",
    time: "11:05 AM",
    link: "glowcare.in/products/vitamin-c-face-serum",
  },
];

const services = [
  {
    title: "WhatsApp Business API setup",
    text: "Get an official WhatsApp account that can message many customers at once, instead of one chat at a time.",
    points: [
      "Business verification and account setup",
      "Phone number and display name registration",
      "Connecting your store to your messaging tool",
      "Message template submission for approval",
    ],
  },
  {
    title: "Abandoned cart recovery",
    text: "Remind shoppers who added products to their cart but left before paying.",
    points: [
      "Reminder messages with the product and a checkout link",
      "A short series of messages sent at planned gaps",
      "Optional offers for shoppers who need a small push",
      "Tracking of the orders you win back",
    ],
  },
  {
    title: "Order updates and follow-ups",
    text: "Set up WhatsApp automation that keeps customers informed after they buy and asks for feedback once the parcel arrives.",
    points: [
      "Order confirmation and shipping messages",
      "Delivery updates with tracking links",
      "Review and feedback requests",
      "Usage tips for your product",
    ],
  },
  {
    title: "Offers and launch broadcasts",
    text: "Plan WhatsApp broadcast campaigns that send one message to the right group of customers about a sale, a launch, or a restock.",
    points: [
      "Customer groups based on past orders",
      "Message copy and images ready to send",
      "A monthly calendar around your launches and festivals",
      "A results report for every campaign",
    ],
  },
  {
    title: "Product catalog campaigns",
    text: "Let customers browse your products inside the chat and go straight to your store.",
    points: [
      "Catalog setup with your products and prices",
      "Collection messages for new arrivals and best sellers",
      "Product suggestions based on past orders",
      "Links that take customers to checkout",
    ],
  },
  {
    title: "Loyalty and repeat orders",
    text: "Give customers a reason to buy from you again.",
    points: [
      "Reorder reminders timed to how fast your product gets used",
      "Early access to new products for loyal customers",
      "Rewards and offers for repeat buyers",
      "Win-back messages for customers who stopped ordering",
    ],
  },
  {
    title: "Growing your WhatsApp list",
    text: "Build a bigger audience for your messages over time, so every campaign reaches more people.",
    points: [
      "A sign-up box at checkout",
      "A website pop-up and a WhatsApp chat button",
      "QR codes on packaging and inserts",
      "Click-to-WhatsApp buttons on your ads and social pages",
    ],
  },
  {
    title: "Chatbots for customer questions",
    text: "Answer common questions at any hour and pass tricky ones to your team.",
    points: [
      "Replies about order status, delivery and returns",
      "Answers to product and size questions",
      "A smooth handover to a team member",
      "A list of the questions customers ask most",
    ],
  },
];

const steps = [
  {
    title: "Check your store, list, and current setup",
    text: "We look at your store, your customer list and any WhatsApp number you already use. Then we decide which messages will help you first.",
  },
  {
    title: "Get your WhatsApp account approved",
    text: "We register your business, set up the official account and submit the first message templates. Approval is handled by WhatsApp, so we start this step early.",
  },
  {
    title: "Collect permission the right way",
    text: "We add clear sign-up points to your store and keep a record of each customer's consent. This keeps your list clean from day one.",
  },
  {
    title: "Write messages Meta approves, buyers read",
    text: "We write each message in simple words, add your product details and links, and get it approved before it goes live.",
  },
  {
    title: "Launch, measure and keep improving",
    text: "We start with a small group of customers and check which messages bring replies and orders. Then we improve the wording, timing, and offers every month.",
  },
];

const categories = [
  {
    title: "FMCG & Consumer Brands",
    text: "Growing direct sales through video marketing, product offers, and customer retention.",
    icon: "bag",
  },
  {
    title: "Food & Beverage",
    text: "Driving repeat orders through social media, subscriptions, and seasonal offers.",
    icon: "cup",
  },
  {
    title: "Health & Wellness",
    text: "Building trust while driving customer acquisition and repeat purchases.",
    icon: "heart",
  },
  {
    title: "Fashion & Apparel",
    text: "Creative-led campaigns that sell new collections and trends.",
    icon: "hanger",
  },
  {
    title: "Lifestyle & Consumer Products",
    text: "Turning product discovery into purchases through compelling creatives and targeted campaigns.",
    icon: "spark",
  },
];

const faqs = [
  {
    question: "What does a D2C WhatsApp marketing agency do?",
    answer:
      "It sets up your WhatsApp Business account, writes your messages, and runs your campaigns. The messages cover things like cart reminders, order updates, and offers.",
  },
  {
    question: "Do I need the WhatsApp Business API?",
    answer:
      "Yes, if you want to message many customers, send automatic messages, or connect your store. The free WhatsApp Business app works for small chats, but it has limits on how many people you can reach.",
  },
  {
    question: "Can I message customers who did not opt in?",
    answer:
      "No. WhatsApp's rules say customers must agree before you send them marketing messages. We help you collect that agreement the right way.",
  },
  {
    question: "Will it work with my Shopify or WooCommerce store?",
    answer:
      "Yes, in most cases, because we connect your store to the messaging tool so cart, order and delivery messages go out on their own. Tell us which platform you use and we will confirm the setup on our first call.",
  },
  {
    question: "How soon will I see orders from WhatsApp?",
    answer:
      "Cart reminders and order updates can start working as soon as your account and message templates are approved. Campaign results build up over the first few weeks as we learn what your customers respond to.",
  },
];

const slideTones = ["purple", "yellow", "pink"];

const d2cWhatsappMarketingContent = {
  path: "/d2c-whatsapp-marketing",
  pageClass: "d2cPage",
  seo: {
    title: "D2C WhatsApp Marketing Agency | GrowBrandz",
    description: "GrowBrandz is a WhatsApp marketing agency for Indian D2C brands. We set up your WhatsApp account, write your messages, and run campaigns.",
  },
  faqTitle: "WhatsApp questions D2C founders ask",
  faqs: faqs,
  brands,
  reasons,
  examples,
  services,
  steps,
  categories,
  slideTones,
};
  return d2cWhatsappMarketingContent;
}

function loadD2cInfluencer() {
const reel1 = "/media/video/brand-1.mp4";

const reel2 = "/media/video/brand-2.mp4";

const reel3 = "/media/video/brand-3.mp4";

const reel4 = "/media/video/brand-4.mp4";

const reel5 = "/media/video/brand-5.mp4";

const brands = [
  { name: "Zam Zam", logo: zamZamLogo },
  { name: "Rio Grande", logo: rioGrandeLogo },
  { name: "Ears Lovingly", logo: earsLogoImage },
  { name: "Drip", logo: dripLogo },
  { name: "Vee Vee", logo: veeVeeLogo },
];

const reels = [
  {
    src: reel1,
    href: "https://www.instagram.com/reel/Deg_kEvCE56/?obrf=eDgxaTd1MnBsaWRp",
    label: "Creator reel 1",
  },
  {
    src: reel2,
    href: "https://www.instagram.com/reel/DZrRMu-TNOR/?psln=MTJrdzB0cHBkNjJq",
    label: "Creator reel 2",
  },
  {
    src: reel3,
    href: "https://www.instagram.com/reel/DW0kAaTznVc/?cplk=bjMyMXVuOWZqZTlo",
    label: "Creator reel 3",
  },
  {
    src: reel4,
    href: "https://www.instagram.com/reel/DWs2qF8gHjc/?exln=bmU0ZjJ6dmI1bDZ4",
    label: "Creator reel 4",
  },
  {
    src: reel5,
    href: "https://www.instagram.com/reel/DbfkUzQE5f8/?vrfl=dTJIOWVmc3F1dmJh",
    label: "Creator reel 5",
  },
];

const reasons = [
  {
    title: "We pick influencers your buyers already follow",
    text: "We choose influencers by who follows them, not by how many follow them. If a creator's audience looks like your buyers, even a smaller account can bring you more orders than a famous one.",
  },
  {
    title: "We brief creators so posts feel natural",
    text: "We send each creator a short brief with your product details and the points that matter, then let them explain it their own way. People can tell when someone is reading a script, so we keep the brief light.",
  },
  {
    title: "We follow every campaign through to sales",
    text: "Likes are nice, but you are running a business. So we look at the orders each creator brings to your store, and that tells you who is worth working with again.",
  },
];

const readiness = [
  {
    title: "Early customer reviews",
    text: "Visitors from a creator's post will look for proof that other people like your product. Even a handful of honest reviews can help them decide.",
  },
  {
    title: "A store page ready for traffic",
    text: "If your pages load slowly or checkout takes too long, visitors leave quickly, and the creator's effort is wasted.",
  },
  {
    title: "A test budget set aside",
    text: "Keep a small amount for creator fees and free products, so you can try a few creators and see who works before you spend more.",
  },
];

const services = [
  {
    title: "Finding the right influencer",
    text: "Who you pick matters more than how much you pay. Micro influencers, with roughly 10,000 to 100,000 followers, are often a good place to start because their followers tend to trust their picks.",
    points: [
      "Creators of different sizes, matched to your goal and budget",
      "Audience checks for real followers and real engagement",
      "Past brand collaborations reviewed for fit",
      "A shortlist with a reason for every choice",
    ],
  },
  {
    title: "Campaign plans and briefs",
    text: "A good campaign starts with a plan you can read in two minutes. It covers what you want, how many creators you need, and what each one will make.",
    points: [
      "The goal and the number of creators needed",
      "Content ideas for Reels, Stories, and videos",
      "A posting calendar around your launches and festivals",
      "Content formats matched to each creator's style",
    ],
  },
  {
    title: "Product seeding and gifting",
    text: "Product seeding means sending your product free to creators and seeing who likes it enough to post. It is a gentle way to test creators before you pay them.",
    points: [
      "Gifting lists built around your product and audience",
      "Product packs and delivery handled for you",
      "Follow-ups so creators post on time",
      "A record of which free products led to posts",
    ],
  },
  {
    title: "Paid creator collaborations",
    text: "When you want more say over the message and the timing, paid posts are the better route. Everything is agreed in writing, so there are no surprises.",
    points: [
      "Fees and deliverables agreed before work begins",
      "Reels, YouTube videos, and Stories planned together",
      "Posting dates agreed in writing",
      "Rights to reuse the content on your website and social pages",
    ],
  },
  {
    title: "Codes, links and reports",
    text: "Every creator gets a tracked link and a code of their own. When someone orders with them, it shows up against that creator's name in your report.",
    points: [
      "A unique link and discount code for each creator",
      "Orders matched to each code in your store",
      "Reach, saves, and clicks shown next to sales",
      "A simple report after every campaign",
    ],
  },
  {
    title: "Contracts and ad disclosures",
    text: "Influencer posts count as advertising in India, and the rules apply to you as well as the creator. GrowBrandz makes sure every paid post is labelled, and every product claim can be backed up.",
    points: [
      "Written agreements covering fees, dates, and content",
      "Clear paid partnership or ad labels on every paid post",
      "Checks on product claims, especially for health and food products",
      "A record of every collaboration, kept for you",
    ],
  },
  {
    title: "Long-term creator partnerships",
    text: "A creator who brings you orders once will often do it again. This is how you build a small group of creators who really know your product.",
    points: [
      "Repeat collaborations with your best performers",
      "Creator ambassadors for new launches",
      "Early access to new products for loyal creators",
      "Regular reviews to drop what is not working",
    ],
  },
];

const steps = [
  {
    title: "Set your goal and budget",
    text: "We start with a simple chat about what you want, such as first orders for a new product or more attention for a launch. Then we decide how to split your budget between creator fees and free products.",
  },
  {
    title: "Shortlist and check creators",
    text: "GrowBrandz puts together a shortlist and looks closely at each creator's audience, past posts and engagement. You see the list and approve it before anyone is contacted.",
  },
  {
    title: "Brief creators and approve content",
    text: "Creators get the brief and send you their drafts. Nothing goes live until you are happy with it.",
  },
  {
    title: "Go live and track every sale",
    text: "Posts go live on the agreed dates and orders start appearing against each creator's name. We keep in touch with creators in the first few days, so you do not have to.",
  },
  {
    title: "Review results and plan the next round",
    text: "Once the campaign ends, you get a simple report on what worked and what did not. The best creators and ideas go straight into your next round.",
  },
];

const categories = [
  {
    title: "FMCG & Consumer Brands",
    text: "Everyday products work well with relatable creators, so expect simple reviews, unboxings, and daily-use videos.",
    icon: "bag",
  },
  {
    title: "Food & Beverage",
    text: "Food sells when people see it being enjoyed, so recipe videos and taste tests from food creators work well, with free packs to start.",
    icon: "cup",
  },
  {
    title: "Health & Wellness",
    text: "Trust matters most here, so creators need real expertise or real experience, and every claim is checked before the post goes live.",
    icon: "heart",
  },
  {
    title: "Fashion & Apparel",
    text: "Shoppers want to see how clothes look and fit, so styling videos and try-on reels from creators who match your customers work best.",
    icon: "hanger",
  },
  {
    title: "Lifestyle & Consumer Products",
    text: "Your product needs to be seen in a real home or a real day, so creators who show it in everyday settings do the most for you.",
    icon: "spark",
  },
];

const faqs = [
  {
    question: "What does a D2C influencer marketing agency do?",
    answer: [
      "It finds influencers your customers already follow, plans and manages the collaborations, and shows you the results.",
    ],
  },
  {
    question: "How much does influencer marketing cost in India?",
    answer: [
      "There are three costs: what you pay the influencer, the products you send them, and the agency fee. Creator fees depend on how big their audience is and what you ask them to make.",
      "After your first call, GrowBrandz will send you a clear plan and quote.",
    ],
  },
  {
    question: "Should I hire an agency or work with creators directly?",
    answer: [
      "If you are just starting, working with one or two creators yourself can be a good way to learn.",
      "An agency starts to make sense when you want many creators at once, need contracts and tracking handled, or do not have time to chase posts and payments. That is when influencer campaign management becomes a full-time job.",
    ],
  },
  {
    question: "How do you track sales from influencers?",
    answer: [
      "Each creator gets a personal link and code, and orders using them show up under their name in your store.",
    ],
  },
  {
    question: "Do creators have to say a post is an ad?",
    answer: [
      "Yes, and this includes gifted products as well as paid ones. A clear label such as #ad or the platform's paid partnership tag is needed, and brands share the responsibility.",
    ],
  },
  {
    question: "How long before a campaign shows results?",
    answer: [
      "You will often see the first orders within a few days of a post going live, while the full effect builds over the next few weeks.",
    ],
  },
];

const d2cInfluencerMarketingContent = {
  path: "/d2c-influencer-marketing",
  pageClass: "d2cPage",
  seo: {
    title: "D2C Influencer Marketing Agency | GrowBrandz",
    description: "GrowBrandz is a D2C influencer marketing agency in India. Find the right influencer, run the campaign, and see which posts bring sales to your store.",
  },
  faqTitle: "Influencer marketing questions D2C founders ask",
  faqs: faqs,
  brands,
  reasons,
  readiness,
  services,
  steps,
  categories,
  reel1,
  reel2,
  reel3,
  reel4,
  reel5,
  reels,
};
  return d2cInfluencerMarketingContent;
}

function loadEcommerceMarketing() {
const clientBrands = [
  { name: "Zam Zam", logo: zamZamLogo },
  { name: "Rio Grande", logo: rioGrandeLogo },
  { name: "Ears Lovingly", logo: earsLogoImage },
  { name: "Drip", logo: dripLogo },
  { name: "Vee Vee", logo: veeVeeLogo },
];

const marketplaces = [
  { name: "Amazon", src: amazonLogo },
  { name: "Flipkart", src: flipkartLogo },
  { name: "Meesho", src: meeshoLogo },
  { name: "Myntra", src: myntraLogo },
  { name: "Ajio", src: ajioLogo },
  { name: "Nykaa", src: nykaaLogo },
  { name: "JioMart", src: jiomartLogo },
  { name: "Snapdeal", src: snapdealLogo },
];

const reasons = [
  {
    title: "One team for every channel",
    text: "Ads, search, messages and creators usually sit with different vendors who never talk to each other. At GrowBrandz they sit with one team, so a change in one place is planned with the rest in mind.",
  },
  {
    title: "Your numbers on the table from day one",
    text: "You see your orders, what each order costs and where it came from, in plain words, from the first month. If something is not working, we say so before you have to ask.",
  },
  {
    title: "Your accounts and data stay yours",
    text: "Your ad accounts, store data and customer lists are set up in your name. If you ever decide to part ways, you keep everything and nothing is held back.",
  },
];

const stages = [
  {
    title: "Just launched",
    text: "You have a product and a store but very few orders. We would start with who your first buyers are, what to say to them, and whether your store is ready for visitors.",
  },
  {
    title: "Orders come in unevenly",
    text: "Some weeks are great and others are quiet. We would look for what causes the swings, such as one ad carrying everything, and build a steadier base.",
  },
  {
    title: "Growing steadily",
    text: "Things are working and you want more without wasting money. GrowBrandz would find which channels deserve a bigger share of your budget and which have stopped paying back.",
  },
  {
    title: "Ready for new markets",
    text: "You sell well in your home region and want to reach the rest of India. The new cities and their buyers get studied first, and then you enter them one step at a time.",
  },
];

const services = [
  {
    title: "Ads that find new buyers",
    text: "Paid campaigns on Meta and Google that reach people likely to buy, with each rupee tracked back to an order.",
    button: "Explore Meta ads",
  },
  {
    title: "Search traffic that keeps coming",
    text: "Product and category pages that show up when shoppers search on Google and in AI answers, so orders keep arriving even when ads are paused.",
    button: "Book a call",
  },
  {
    title: "Messages that bring buyers back",
    text: "WhatsApp and email messages for left carts, order updates and reorders, so a first purchase has a reason to become a second.",
    button: "Explore WhatsApp marketing",
    to: "/d2c-whatsapp-marketing",
  },
  {
    title: "Creators your customers trust",
    text: "Creator campaigns that put your product in front of people who already follow and trust the person recommending it.",
    button: "Find ideal influencers for your brand",
    to: "/d2c-influencer-marketing",
  },
  {
    title: "Photos and videos that sell",
    text: "Product photos, model shoots and short videos made for your product pages and your ads.",
    button: "Book a call",
  },
  {
    title: "Social media that builds trust",
    text: "A steady social presence that shows real people using your product, so new visitors feel safe buying.",
    button: "Explore social media marketing",
    to: "/social-media-marketing-agency",
  },
  {
    title: "A store that is easy to buy from",
    text: "Faster pages, clearer product details and a simpler checkout, so the visitors you pay for actually place an order.",
    button: "Explore ecommerce website development",
    to: "/ecommerce-website-development",
  },
];

const days = [
  {
    range: "1–30",
    title: "Get the basics right",
    text: "We study your store, your buyers and your past results, and set up tracking so every order can be traced to where it came from. You receive a short plan that says what will happen first and why.",
  },
  {
    range: "31–60",
    title: "Test what sells",
    text: "The first campaigns go live as small tests. GrowBrandz tries different offers, messages and channels, then keeps what brings orders and drops what does not.",
  },
  {
    range: "61–90",
    title: "Grow what works",
    text: "Budget moves toward the channels that are paying back, and the next set of ideas goes into testing. By the end of month three you have a clear picture of what works for your store and a plan for the next quarter.",
  },
];

const seasons = [
  {
    title: "Before the sale: get ready early",
    text: "Planning starts weeks ahead and covers offers, stock levels, creatives, store speed and the messages you will send. This is also when your customer list is warmed up.",
  },
  {
    title: "During the sale: stay on top of it",
    text: "Budgets and ads are checked every day, so money moves quickly to what is selling and away from what is not.",
  },
  {
    title: "After the sale: keep the new buyers",
    text: "Festive shoppers are often one-time buyers. Follow-up messages and offers give them a reason to come back once the rush is over.",
  },
];

const reportParts = [
  {
    title: "Orders and revenue",
    text: "How many orders came in and how much they brought, compared with last month.",
  },
  {
    title: "Cost per order",
    text: "What you spent to win each order, split by channel.",
  },
  {
    title: "Repeat buyers",
    text: "How many customers came back to order again.",
  },
  {
    title: "Best channel this month",
    text: "Which channel brought the most orders for the money, and which one fell behind.",
  },
  {
    title: "What we changed",
    text: "The tests that were run, what was stopped and the reason why.",
  },
  {
    title: "What happens next",
    text: "The plan for the coming month, so there are no surprises.",
  },
];

const brands = [
  {
    title: "New D2C brands",
    text: "You are building your first online sales and want a plan that is not guesswork.",
  },
  {
    title: "Regional brands going national",
    text: "You are well known in your region and want buyers in new cities.",
  },
  {
    title: "Product companies going direct",
    text: "You already sell through shops or distributors and want your own direct channel, without upsetting the partners you have.",
  },
  {
    title: "Stores selling on marketplaces too",
    text: "You sell on marketplaces and want your own store to bring in customers that you keep.",
  },
];

const checks = [
  {
    title: "Who will run my account?",
    text: "A named person who works on your account every week and whom you can message directly. You are not handed to a junior after the sales call.",
  },
  {
    title: "Will I own my ad accounts and data?",
    text: "Yes. Your ad accounts, tracking and customer lists sit in your name, so you can leave at any time with everything.",
  },
  {
    title: "What will you report each month?",
    text: "Orders, cost per order, repeat buyers and what was changed. Clicks and likes only appear when they help explain an order.",
  },
  {
    title: "How long is the contract?",
    text: "Our terms are solid and defined, so you never feel stuck if the work is not right for you.",
  },
  {
    title: "Have you worked with brands like mine?",
    text: "Ask to see stories from brands of your size and category, with real numbers. The growth stories below are a good place to start.",
  },
  {
    title: "What will you not do for me?",
    text: "We will not promise a fixed number of orders, spend your budget without your approval, or hide a bad month from you.",
  },
];

const faqs = [
  {
    question: "How much does an ecommerce marketing company charge in India?",
    answer:
      "Most stores pay for two things: the money spent on ads and the agency's own fee. The fee depends on how many channels you need and how much work each one takes, so a store that needs only ads pays less than one that needs the full plan. GrowBrandz puts the fee in writing after a short call, with nothing hidden.",
  },
  {
    question: "Ecommerce marketing firm, freelancer or in-house team?",
    answer:
      "A freelancer works well for one task, such as running ads. An in-house team gives you full control but takes time and salary to build. An ecommerce marketing firm like GrowBrandz makes sense when you need several skills working together without hiring for each one.",
  },
  {
    question: "Can you help if I sell on marketplaces too?",
    answer:
      "GrowBrandz focuses on growing your own store, because that is where you keep the customer and the data. If you also sell on marketplaces, we can plan your store marketing around that, and we will say which parts we can handle.",
  },
  {
    question: "What do you need from me to start?",
    answer:
      "Access to your store, your ad accounts and any past reports, plus an hour of your time to explain your product and your buyers. If you do not have ad accounts yet, we can help you set them up in your name.",
  },
  {
    question: "Do I have to sign a long contract?",
    answer:
      "No. GrowBrandz is flexible, so you can step away if it is not working for you.",
  },
  {
    question: "How soon will I see more orders?",
    answer:
      "Early changes, such as better tracking or a faster store, can show up within weeks. New campaigns usually need one to two months of testing before the results are clear.",
  },
  {
    question: "How is ecommerce marketing different from digital marketing?",
    answer:
      "Digital marketing covers any promotion online, including for services and offline shops. Ecommerce marketing has one goal, which is getting people to buy products from an online store, so every activity is judged by the orders it brings.",
  },
  {
    question: "Is ecommerce marketing worth it for a small store?",
    answer:
      "It can be, if your product sells and your store is ready for visitors.",
  },
  {
    question: "Which channels work best for an Indian online store?",
    answer:
      "Paid ads on Meta and Google bring new buyers quickly, search brings steady orders over time, and WhatsApp and email bring buyers back. The mix is chosen after studying your product and customers.",
  },
];

const ecommerceMarketingContent = {
  path: "/ecommerce-marketing-agency",
  pageClass: "ecomPage",
  seo: {
    title: "Ecommerce Marketing Agency in India | GrowBrandz",
    description: "GrowBrandz is an ecommerce marketing agency in India. One team plans your ads, search, messages and content so you can see what brings orders.",
  },
  faqTitle: "Ecommerce marketing questions founders ask",
  faqs: faqs,
  clientBrands,
  marketplaces,
  reasons,
  stages,
  services,
  days,
  seasons,
  reportParts,
  brands,
  checks,
};
  return ecommerceMarketingContent;
}

function loadEcommerceWebsite() {
function Icon({ children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const clientBrands = [
  { name: "Zam Zam", logo: zamZamLogo },
  { name: "Rio Grande", logo: rioGrandeLogo },
  { name: "Ears Lovingly", logo: earsLogoImage },
  { name: "Drip", logo: dripLogo },
  { name: "Vee Vee", logo: veeVeeLogo },
];

const includes = [
  {
    title: "Store design and user experience",
    text: "How your store looks and feels, from the home page to the product pages and the cart. Good ecommerce web design services make products easy to find and the next step obvious, especially on a mobile device.",
    tone: "tall",
    image: fashionHero,
    icon: (
      <Icon>
        <rect x="4" y="5" width="16" height="14" rx="2" />
        <path d="M4 9h16M8 13h4" />
      </Icon>
    ),
  },
  {
    title: "Store development and admin",
    text: "The code and tools behind the design. This covers your product catalogue, search and filters, discount codes, order management and a simple admin panel you can run yourself.",
    tone: "yellow",
    image: productListing,
    icon: (
      <Icon>
        <path d="M8 8l-4 4 4 4M16 8l4 4-4 4" />
      </Icon>
    ),
  },
  {
    title: "Payments, shipping and integrations",
    text: "UPI, cards and cash on delivery are connected, along with your courier partners, GST invoices and the tools you already use. Orders then move from checkout to doorstep without manual work.",
    tone: "pink",
    image: checkoutMobile,
    icon: (
      <Icon>
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <path d="M3 10h18M7 15h4" />
      </Icon>
    ),
  },
  {
    title: "Testing, launch and support",
    text: "Every page, payment, and device is checked before launch. After that, the store is handed over, and we stay available if something needs fixing.",
    tone: "span2",
    icon: (
      <Icon>
        <path d="M8 12l2.5 2.5L16 9" />
        <circle cx="12" cy="12" r="8" />
      </Icon>
    ),
  },
];

const services = [
  {
    title: "New store development",
    text: "Build a new online store from scratch, from the first design to the day it goes live.",
    icon: (
      <Icon>
        <path d="M6 9h12l-1 10H7L6 9z" />
        <path d="M9 9V7a3 3 0 0 1 6 0v2" />
      </Icon>
    ),
  },
  {
    title: "Store redesign",
    text: "Give an older store a cleaner look and an easier path to checkout, without losing what already works.",
    icon: (
      <Icon>
        <path d="M4 12a8 8 0 0 1 13.5-5.8" />
        <path d="M16 4v4h-4" />
        <path d="M20 12a8 8 0 0 1-13.5 5.8" />
        <path d="M8 20v-4h4" />
      </Icon>
    ),
  },
  {
    title: "Platform migration",
    text: "Move your store to a better platform, with your products, customers, and Google rankings carried across with care.",
    icon: (
      <Icon>
        <path d="M4 7h7v10H4z" />
        <path d="M13 12h6" />
        <path d="M16 9l3 3-3 3" />
      </Icon>
    ),
  },
  {
    title: "Custom features and integrations",
    text: "Add what your store is missing, such as subscriptions, bundles, size guides, loyalty points, or links to your inventory and shipping tools.",
    icon: (
      <Icon>
        <path d="M12 4v16M4 12h16" />
        <circle cx="12" cy="12" r="8" />
      </Icon>
    ),
  },
  {
    title: "Speed and conversion fixes",
    text: "Find what slows your store down or makes shoppers leave, then fix the pages and steps that matter most.",
    icon: (
      <Icon>
        <path d="M5 16a7 7 0 1 1 14 0" />
        <path d="M12 13l3-3" />
      </Icon>
    ),
  },
  {
    title: "Store care and support",
    text: "Monthly help to keep your store updated, secure, and running smoothly, so a small issue never costs you a sale.",
    icon: (
      <Icon>
        <path d="M12 4l7 3v5c0 4.2-2.8 6.8-7 8-4.2-1.2-7-3.8-7-8V7l7-3z" />
      </Icon>
    ),
  },
];

const reasons = [
  {
    title: "Built by a marketing team",
    text: "GrowBrandz also runs ads, search, and messages for top ecommerce brands in India. Your store is built by people who know how visitors arrive and what makes them buy, and pages are planned around what shoppers click, not just how they look.",
  },
  {
    title: "Product pages ready for Google and AI search",
    text: "Clean page structure, complete product details, and the right markup help your products show up in Google and in AI search like ChatGPT, Claude, Perplexity and more. This is set up while the store is built, not added later.",
  },
  {
    title: "Fast and smooth on every device",
    text: "Most shoppers browse on a mobile device, so every page is built mobile first and tested on different screens and slower networks. A fast store also keeps visitors from leaving before they see your product.",
  },
  {
    title: "A checkout made for Indian shoppers",
    text: "UPI, cards, wallets, and cash on delivery sit in a short checkout with PIN code checks, so shoppers do not give up halfway.",
  },
  {
    title: "Tracking ready for marketing from day one",
    text: "Your analytics and ad tracking are set up before launch, so from the first order you can see where your buyers came from.",
  },
  {
    title: "You own your store and its code",
    text: "The store, the domain, and the code all belong to you from the first day, so changing partners later never means starting over.",
  },
];

const platforms = [
  {
    title: "Hosted store platforms",
    text: "Platforms like Shopify look after the technical side for you. They suit most D2C brands that want to launch quickly and keep the store easy to manage.",
  },
  {
    title: "WordPress with WooCommerce",
    text: "A good fit if you already run a WordPress site or want full control over content and features. It needs more care with hosting, updates, and speed.",
  },
  {
    title: "Custom-built stores",
    text: "Best for stores with unusual needs, such as complex pricing, many product options, or links to your own systems. It takes longer to build and needs more upkeep.",
  },
];

const phases = [
  {
    range: "1–2",
    title: "Plan and design",
    text: "We agree on what the store needs and map out the pages. Then you get design samples for the home page, a product page, and the checkout, and you approve a direction before any building starts.",
  },
  {
    range: "3–5",
    title: "Build and connect",
    text: "The store is built on a private link that you can open at any time. Products, payments, shipping, and tracking are connected as we go, and you can review progress every week.",
  },
  {
    range: "6",
    title: "Test and go live",
    text: "Every page, payment, and device is tested, and your team is shown how the admin works. The store then goes live on a day you choose, and you receive the logins and files on the same day.",
  },
];

const categories = [
  {
    title: "FMCG & Consumer Brands",
    text: "Bundles, pack sizes and easy reordering for products that customers buy again and again.",
  },
  {
    title: "Food & Beverage",
    text: "Pin code checks for delivery, subscriptions, and clear details on ingredients and shelf life.",
  },
  {
    title: "Health & Wellness",
    text: "Clear product information, trust signals and wording that stays within the advertising rules for health claims.",
  },
  {
    title: "Fashion & Apparel",
    text: "Size guides, clear returns information and image galleries that show fit and fabric.",
  },
  {
    title: "Lifestyle & Consumer Products",
    text: "Gift options, collections, and product pages that show the item in real use.",
  },
];

const faqs = [
  {
    question: "What is ecommerce website development and what does it include?",
    answer:
      "Ecommerce website development, also called ecommerce web development, is the work of building an online store where customers can browse, pay, and place orders. Ecommerce web development services usually cover the design, the store's code and admin, payment and shipping connections, and testing before launch.",
  },
  {
    question: "How much does ecommerce website development cost in India?",
    answer:
      "The cost depends on three things: the platform, how custom the design is, and how many features you need. GrowBrandz gives you a written scope and quote after a short call.",
  },
  {
    question: "How long does it take to build an ecommerce website?",
    answer:
      "A typical store takes about six weeks from the first call to launch. A larger catalogue, custom features or a platform move can add time, and a clear plan with dates is agreed at the start.",
  },
  {
    question: "Which platform is best for an Indian online store?",
    answer:
      "For most D2C brands, a hosted platform such as Shopify is the easiest way to launch and manage a store. WooCommerce suits brands that already use WordPress, and a custom build suits stores with unusual needs. The best choice depends on your products, your team and how fast you plan to grow.",
  },
  {
    question: "Can you move my store without losing my Google rankings?",
    answer:
      "Yes, if the move is planned properly. Old page addresses are matched to the new ones, redirects are set up, and rankings are checked after the move. Some small movement is normal in the first few weeks.",
  },
  {
    question: "Will my store work well on mobile?",
    answer:
      "Yes, stores are designed for phones first, then adapted for larger screens, and tested on different devices and networks before launch.",
  },
  {
    question: "Are my customers' data and payments safe on my store?",
    answer:
      "Payments are handled by established payment gateways, so card details do not sit on your own server. Your store also gets an SSL certificate, regular backups, and security updates.",
  },
  {
    question: "Do you offer support after launch?",
    answer:
      "Yes, after launch there is a support window for fixes, and you can continue with monthly care for updates, security, and improvements.",
  },
  {
    question: "Do I need my own store if I sell on marketplaces?",
    answer:
      "Marketplaces bring buyers, but you do not own the customer or the data. Your own store lets you build your brand, keep customer details, and run your own offers, and many brands use both.",
  },
  {
    question: "Can you add features to my existing store?",
    answer:
      "Yes, common additions include subscriptions, bundles, size guides, loyalty points, and links to inventory or shipping tools. We first check how your store was built, so new features do not slow it down.",
  },
];

const integrationPartners = [
  { name: "Razorpay", logo: razorpayLogo },
  { name: "Paytm", logo: paytmLogo },
  { name: "Cashfree", logo: cashfreeLogo },
  { name: "Shiprocket", logo: shiprocketLogo },
  { name: "Google Pay", logo: googlepayLogo },
  { name: "PayU", logo: payuLogo },
];

const ecommerceWebsiteDevelopmentContent = {
  path: "/ecommerce-website-development",
  pageClass: "ewdPage",
  seo: {
    title: "Ecommerce Website Development Company in India | GrowBrandz",
    description: "GrowBrandz is an ecommerce website development company in India. We build fast online stores with UPI, COD, SEO, and tracking set up from day one.",
  },
  faqTitle: "Ecommerce website development questions founders ask",
  faqs: faqs,
  clientBrands,
  includes,
  services,
  reasons,
  platforms,
  phases,
  categories,
  integrationPartners,
};
  return ecommerceWebsiteDevelopmentContent;
}

function loadShopifyWebsite() {
function Icon({ children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const clientBrands = [
  { name: "Zam Zam", logo: zamZamLogo },
  { name: "Rio Grande", logo: rioGrandeLogo },
  { name: "Ears Lovingly", logo: earsLogoImage },
  { name: "Drip", logo: dripLogo },
  { name: "Vee Vee", logo: veeVeeLogo },
];

const storeTypes = [
  {
    title: "Customised Shopify theme",
    text: "Start with a proven Shopify theme and customise its colours, fonts, product pages, and collections to match your brand. A good choice if you are launching your first online store.",
    timeline: "3-4 weeks",
  },
  {
    title: "Shopify theme with essential apps",
    text: "Add apps for customer reviews, product bundles, subscriptions, and COD verification. We select and test the apps your store actually needs, without adding unnecessary features.",
    timeline: "4-6 weeks",
  },
  {
    title: "Custom Shopify development",
    text: "Need something beyond standard themes and apps? We build custom sections, product layouts, and additional features to match your business requirements.",
    timeline: "6-10 weeks",
  },
  {
    title: "Fully custom Shopify storefront",
    text: "Get a storefront designed around your brand, product catalogue, and shopping experience. This approach is suitable for businesses with more complex design and functionality requirements.",
    timeline: "10 weeks or more",
  },
];

const indiaSetup = [
  {
    title: "UPI, cards, and wallet payments",
    text: "Connect payment gateways such as Razorpay, Paytm, and Cashfree to accept UPI, debit cards, credit cards, and supported wallets. We test the payment flow to make sure customers can complete their purchases without unnecessary steps.",
    icon: (
      <Icon>
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <path d="M3 10h18" />
      </Icon>
    ),
  },
  {
    title: "Cash on delivery with order verification",
    text: "Give customers the option to pay when their orders arrive. We can integrate COD verification tools with OTP confirmation and other checks to help reduce fake orders and unnecessary returns.",
    icon: (
      <Icon>
        <path d="M6 9h12l-1 10H7L6 9z" />
        <path d="M9 9V7a3 3 0 0 1 6 0v2" />
      </Icon>
    ),
  },
  {
    title: "GST and invoice configuration",
    text: "Set up your product tax settings and invoice generation based on your business requirements, making order and tax records easier to manage.",
    icon: (
      <Icon>
        <path d="M4 7h16v10H4z" />
        <path d="M8 7V5h8v2" />
      </Icon>
    ),
  },
  {
    title: "Shipping and delivery integration",
    text: "Connect courier platforms such as Shiprocket and other supported delivery partners. Customers can check delivery availability, receive tracking updates, and follow their orders after purchase.",
    icon: (
      <Icon>
        <path d="M4 16l5-5 3 3 8-8" />
        <path d="M14 6h6v6" />
      </Icon>
    ),
  },
  {
    title: "Address and PIN code validation",
    text: "Help customers enter complete delivery details during checkout. PIN code serviceability checks and address validation can reduce avoidable delivery issues.",
    icon: (
      <Icon>
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" />
      </Icon>
    ),
  },
];

const services = [
  {
    title: "Shopify store development",
    text: "Launch a new Shopify store with your product catalogue, collections, payment gateways, shipping options, and essential store settings configured before launch.",
    tone: "wide",
    icon: (
      <Icon>
        <path d="M6 9h12l-1 10H7L6 9z" />
        <path d="M9 9V7a3 3 0 0 1 6 0v2" />
      </Icon>
    ),
  },
  {
    title: "Shopify website design",
    text: "Create a store that reflects your brand and makes shopping simple. We design homepages, product pages, collection pages, and other important sections with mobile shoppers in mind.",
    tone: "tall",
    icon: (
      <Icon>
        <path d="M5 16l4-8 3 5 2-3 5 6" />
        <path d="M4 19h16" />
      </Icon>
    ),
  },
  {
    title: "Shopify store migration",
    text: "Moving from WooCommerce, Wix, Magento, or another platform? We help transfer your products, customer information, and important website data while planning URL redirects to protect your existing search visibility.",
    tone: "",
    icon: (
      <Icon>
        <path d="M4 7h7v10H4z" />
        <path d="M13 12h6" />
        <path d="M16 9l3 3-3 3" />
      </Icon>
    ),
  },
  {
    title: "Shopify theme customization",
    text: "Make your existing Shopify theme work better for your business. We customise layouts, sections, navigation, and product pages to match your requirements.",
    tone: "accent",
    icon: (
      <Icon>
        <path d="M4 6h16v12H4z" />
        <path d="M8 6V4h8v2" />
      </Icon>
    ),
  },
  {
    title: "Shopify apps and custom features",
    text: "Need product reviews, subscriptions, loyalty programmes, or other features? We integrate suitable Shopify apps or develop custom functionality when existing apps do not meet your needs.",
    tone: "soft",
    icon: (
      <Icon>
        <path d="M12 4v16M4 12h16" />
        <circle cx="12" cy="12" r="8" />
      </Icon>
    ),
  },
  {
    title: "Shopify store optimisation",
    text: "Improve page loading speed, mobile usability, navigation, and checkout experience. We identify issues that make shopping difficult and work on practical improvements.",
    tone: "",
    icon: (
      <Icon>
        <path d="M5 16a7 7 0 1 1 14 0" />
        <path d="M12 13l3-3" />
      </Icon>
    ),
  },
];

const team = [
  {
    title: "Shopify website designers",
    text: "Our designers create the visual layout of your store, including the homepage, product pages, and shopping experience. The focus is on making your brand look consistent and your products easy to explore.",
    icon: (
      <Icon>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c1.2-2.6 3.2-4 6-4s4.8 1.4 6 4" />
      </Icon>
    ),
  },
  {
    title: "Shopify website developers",
    text: "Our Shopify web developers bring the designs to life. They handle theme development, custom features, payment integrations, shipping connections, and technical setup.",
    icon: (
      <Icon>
        <path d="M8 8l-4 4 4 4M16 8l4 4-4 4" />
      </Icon>
    ),
  },
  {
    title: "Dedicated project lead",
    text: "You have one point of contact throughout the project. They share progress updates, coordinate tasks, and help you get answers to your questions.",
    icon: (
      <Icon>
        <path d="M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
        <path d="M6 19c1-2.4 3-3.5 6-3.5S17 16.6 18 19" />
        <path d="M18 8h3M19.5 6.5v3" />
      </Icon>
    ),
  },
  {
    title: "Growth marketing support",
    text: "We also consider what happens after launch. Our marketing team checks important SEO elements, analytics, and conversion tracking so your store is better prepared for marketing campaigns.",
    icon: (
      <Icon>
        <path d="M4 16l5-5 3 3 8-8" />
        <path d="M14 6h6v6" />
      </Icon>
    ),
  },
];

const migration = [
  {
    title: "Transfer your important store data",
    text: "We migrate your products, images, customer information, and other supported store data. We also check the transferred information against your existing store.",
  },
  {
    title: "Set up redirects for existing URLs",
    text: "Your old website URLs are mapped to their relevant new Shopify pages. This helps customers find the right products and helps search engines understand the changes.",
  },
  {
    title: "Test before your new store goes live",
    text: "We build and test your Shopify store before switching over. Once the important pages, payments, and checkout are ready and you approve the store, we plan the launch.",
  },
];

const afterLaunch = [
  {
    title: "Week 1 - Order and payment checks",
    text: "We monitor the initial orders and check for payment, checkout, shipping, and tracking issues. Any identified problems are addressed.",
  },
  {
    title: "Weeks 2-3 - Store performance review",
    text: "We review page speed, mobile experience, checkout behaviour, and tracking to identify areas that need improvement.",
  },
  {
    title: "Week 4 - Your next improvement plan",
    text: "You receive a prioritised list of recommended improvements based on the issues identified and opportunities to improve your store.",
  },
];

const faqs = [
  {
    question: "What does Shopify website development include?",
    answer:
      "Shopify website development includes designing, building, and setting up your online store. It covers theme customization, product pages, payment gateways, shipping integrations, apps, testing, and launch. You also receive a handover to help you manage your store.",
  },
  {
    question: "How much does Shopify website development cost in India?",
    answer:
      "The cost depends on your store design, required features, integrations, and level of customization. You should also consider ongoing expenses such as your Shopify subscription, payment gateway charges, applicable transaction fees, GST, and paid apps. GrowBrandz provides a project scope and quotation based on your requirements.",
  },
  {
    question: "How long does it take to build a Shopify store?",
    answer:
      "A Shopify store using a customised theme usually takes 3-4 weeks. Stores requiring additional apps may take 4-6 weeks, while custom development can take 6-10 weeks or longer. The final timeline depends on the project scope and requirements.",
  },
  {
    question: "Is Shopify Payments available in India?",
    answer:
      "No. Shopify Payments is currently unavailable to merchants in India. Indian Shopify stores can use supported third-party payment gateways such as Razorpay, PayU, and Cashfree. Additional transaction fees may apply depending on your Shopify plan and payment setup.",
  },
  {
    question: "Do I need a Shopify website designer or developer?",
    answer:
      "A designer focuses on your store's appearance, layout, and shopping experience. A developer handles the technical side, including theme customization, integrations, and custom features. If you need a complete online store, having both skills within one team makes the process easier.",
  },
  {
    question: "Should I hire a Shopify web development agency or a freelancer?",
    answer:
      "A freelancer can be suitable for smaller tasks, such as changing a theme section or fixing a particular issue. A Shopify web development agency is a better option when you need design, development, integrations, testing, and ongoing support together.",
  },
  {
    question: "Is Shopify better than WooCommerce for an Indian D2C brand?",
    answer:
      "Both platforms can work well. Shopify is a good choice if you want a managed ecommerce platform with hosting, security, and updates handled for you. WooCommerce may suit businesses that need more control over their WordPress website and technical setup. The right choice depends on your business requirements.",
  },
  {
    question: "Will I own my Shopify store after development?",
    answer:
      "Yes. Your Shopify store and domain should be registered under your business ownership. Custom code and third-party apps should also have clear ownership and access arrangements. You can work with another development partner whenever you choose.",
  },
  {
    question: "Can you migrate my existing store to Shopify without losing SEO rankings?",
    answer:
      "We plan migrations to minimise SEO impact. This includes mapping old URLs to new pages, setting up 301 redirects, transferring relevant content, and checking important pages after launch. However, no agency can guarantee that rankings will remain exactly the same during a platform migration.",
  },
  {
    question: "Do I need Shopify Plus for my D2C business?",
    answer:
      "Not necessarily. Most growing D2C businesses can start with a standard Shopify plan. Shopify Plus is worth considering when your business needs advanced features, higher-volume operations, or more complex checkout requirements.",
  },
  {
    question: "Do you provide support after my Shopify store goes live?",
    answer:
      "Yes. We review the store during the first 30 days, checking orders, payments, speed, checkout, and tracking. We can also discuss ongoing maintenance and improvement requirements based on your business needs.",
  },
];

const shopifyWebsiteDevelopmentContent = {
  path: "/shopify-website-development",
  pageClass: "shopPage",
  seo: {
    title: "Shopify Website Development Agency in India | GrowBrandz",
    description: "GrowBrandz is a Shopify website development agency in India. We build D2C stores with UPI, COD, GST, and speed setup from day one.",
  },
  faqTitle: "Frequently asked questions about Shopify website development",
  faqs: faqs,
  clientBrands,
  storeTypes,
  indiaSetup,
  services,
  team,
  migration,
  afterLaunch,
};
  return shopifyWebsiteDevelopmentContent;
}

function loadGoogleAds() {
const campaignServices = [
  {
    title: "Google Search ads",
    text: "Show your D2C brand when shoppers search for your products, your brand name, or a problem you solve. Search ads work well for people who are ready to buy.",
  },
  {
    title: "Google Shopping ads",
    text: "Google product ads show your photo, price, and reviews right in the search results. As a Google Shopping ads agency for D2C brands, we build them on a feed that is checked and approved.",
  },
  {
    title: "Performance Max campaigns",
    text: "One campaign that runs across Search, Shopping, YouTube, Display, and more, using your products and creatives. It is a good fit once you have steady orders and a healthy feed.",
  },
  {
    title: "YouTube and Demand Gen ads",
    text: "Video and image ads for people who have not heard of your brand yet. They help a new D2C brand build demand beyond search.",
  },
  {
    title: "Retargeting for visitors who left",
    text: "Google retargeting ads remind visitors about the product they viewed or the cart they left, with a message that matches where they stopped.",
  },
  {
    title: "Conversion tracking and reporting",
    text: "Your store sales, Google Ads, and Google Analytics are connected, so every order is traced back to the campaign that earned it.",
  },
];

const campaignFits = [
  {
    number: "A",
    title: "Shopping with AI Max: more control",
    text: "Standard Shopping campaigns keep your Shopping data separate, and AI Max adds wider matching and better ad text on top. This suits stores with a focused catalogue that want clear reporting.",
  },
  {
    number: "B",
    title: "Performance Max: more reach",
    text: "Performance Max shows your products across all Google from one campaign. It suits stores with a larger catalogue and steady orders, because the AI needs enough sales data to learn.",
  },
  {
    number: "C",
    title: "Both together: how stores scale",
    text: "Many growing D2C stores run both, with Shopping covering their best sellers and Performance Max reaching new buyers. We decide the split based on your margins and results.",
  },
];

const feedServices = [
  {
    title: "Product titles that match how shoppers search",
    text: "Titles include the words buyers type, such as the product type, size, and main benefit.",
  },
  {
    title: "Details Google's AI can read and trust",
    text: "Complete descriptions and attributes such as colour, material, and size help the AI match your products to the right searches.",
  },
  {
    title: "Disapproved products found and fixed",
    text: "Products that Google rejects for missing details or policy issues are found and fixed, so they can show again.",
  },
  {
    title: "Prices and stock that match your store",
    text: "Your feed stays in sync with your store, so shoppers never click an ad for a price or an item that has changed.",
  },
  {
    title: "Images that win the click",
    text: "Clear, bright product images that stand out in a row of similar results.",
  },
  {
    title: "Merchant Center checked every week",
    text: "Warnings and drops in approved products are reviewed weekly, before they cost you sales.",
  },
];

const profitMetrics = [
  {
    title: "Margins by product",
    text: "Your best sellers and your low-margin products need different ROAS targets, so campaigns are set up around each group.",
  },
  {
    title: "New customers and repeat buyers",
    text: "Reports show how many orders came from new customers, since a new buyer is worth more than a repeat order that would have happened anyway.",
  },
  {
    title: "One report that matches your store",
    text: "Numbers from Google Ads are checked against your store's real orders, so your report has no gaps.",
  },
  {
    title: "Delivered orders, not just placed ones",
    text: "Where possible, orders that come back undelivered are removed from your results, so you see the sales you actually kept.",
  },
];

const budgetSteps = [
  {
    title: "Step 1: Fix tracking and your feed",
    text: "Spending stays low while we connect your tracking, clean your product feed, and set your profit targets. This stage protects you from paying for clicks that cannot be measured.",
  },
  {
    title: "Step 2: Test with small budgets",
    text: "Run a few campaigns side by side with modest budgets, each testing a different audience, product group, or ad. You see which ones bring orders at a cost you can afford.",
  },
  {
    title: "Step 3: Scale only what pays back",
    text: "Budget moves to the campaigns that earn more than they cost, and the weak ones are paused. From here, spending grows in steady steps instead of sudden jumps.",
  },
];

const ownershipPoints = [
  {
    title: "The Google Ads account is in your name",
    text: "Your Google Ads account, Merchant Center, and Analytics are opened under your business. GrowBrandz is added as a manager, so you stay the owner.",
  },
  {
    title: "You see every number, live",
    text: "You get access to a live report and to Google Ads itself, so you can check spend and results at any time.",
  },
  {
    title: "No lock-in contract",
    text: "Our work runs on contract terms, so you can stop if it is not right for you.",
  },
];

const agencyOptions = [
  {
    title: "A freelancer",
    text: "Freelancers cost less and work well for a single task, such as setting up Search ads. The risk is that one person handles strategy, creative, tracking, and the feed, so gaps appear when they are busy or away.",
  },
  {
    title: "An in-house hire",
    text: "A full-time person knows your brand deeply and works only for you. It takes time to hire, and one person rarely covers feeds, creative, tracking, and strategy.",
  },
  {
    title: "A Google Ads company like GrowBrandz",
    text: "A team covers the whole setup, from the feed and tracking to ads and reporting, so work continues when one person is away. It suits D2C brands that want a full set of skills without hiring for each one.",
  },
];

const d2cCategories = [
  {
    title: "FMCG & Consumer Brands",
    text: "Bundles and pack sizes go into the feed, so shoppers can compare options and buy more per order.",
  },
  {
    title: "Food & Beverage",
    text: "Searches spike around festivals and seasons, so campaigns and budgets are planned before each peak.",
  },
  {
    title: "Health & Wellness",
    text: "Google has strict rules on health claims, so ad wording and landing pages are written to follow them.",
  },
  {
    title: "Fashion & Apparel",
    text: "Size, colour, and gender details in the feed decide whether your products show for the right searches.",
  },
  {
    title: "Lifestyle & Consumer Products",
    text: "Higher-priced items need more convincing, so YouTube and retargeting support your Shopping ads.",
  },
];

const faqItems = [
  {
    question: "What does a Google Ads agency do for a D2C brand?",
    answer: "A Google Ads agency for D2C brands plans, runs, and improves the Google campaigns that bring buyers to your store. This includes Search, Shopping, and Performance Max ads, your product feed, tracking, and monthly reports on the orders each campaign earns.",
  },
  {
    question: "How much does a Google Ads agency charge in India?",
    answer: "You pay two things: the ad spend that goes to Google, and the agency's fee. Fees are usually a fixed monthly amount, a share of your ad spend, or a mix of both, and they depend on how many campaigns and how much reporting you need. We give you a written quote after a short call.",
  },
  {
    question: "How much should D2C brands spend on Google Ads?",
    answer: "Spend enough to get steady orders, which is the number of orders you want multiplied by what you can pay for one order. For example, if you can pay Rs 400 per order and want 100 orders, a budget near Rs 40,000 is a sensible start. We work out your own numbers from your margins.",
  },
  {
    question: "Is a Google PPC agency the same as a Google Ads agency?",
    answer: "Yes, they do the same job. PPC means pay-per-click advertising, and Google Ads is Google's PPC platform, which many people still call Google AdWords. A general PPC agency may also run ads on other platforms, while GrowBrandz focuses on Google for this service.",
  },
  {
    question: "What is a good ROAS for a D2C brand?",
    answer: "A good ROAS is one above your break-even point, which is 1 divided by your profit margin. For a product with a 50% margin, break-even is 2, so anything above 2 earns a profit before costs such as shipping, returns, and fees. Your target should be set for each product, not as one number for the whole store.",
  },
  {
    question: "How long does Google Ads take to work?",
    answer: "Search and Shopping ads can bring first orders within a few weeks, while campaigns usually need one to two months of testing before results are steady. Smart bidding needs enough orders to learn, so brands with fewer orders may take longer.",
  },
  {
    question: "Who owns my Google Ads account?",
    answer: "You own it, because your Google Ads account is opened in your business name. With your approval, GrowBrandz is added as a manager, and you can remove access at any time while keeping all your data.",
  },
  {
    question: "Can you run Google Ads for my Shopify store?",
    answer: "Yes, Google Ads for Shopify stores connects your products to Merchant Center, so your Shopping and Performance Max campaigns use your live catalogue. GrowBrandz also builds Shopify stores, so feed and tracking problems can be fixed at the source.",
  },
  {
    question: "How do I choose the best Google Ads agency for D2C?",
    answer: "Look for a Google Ads marketing agency that works with D2C brands, shows real results from stores like yours, gives you your own account, and reports on orders, not just clicks. The best Google Ads agency for you is one that explains its plan in plain words and lets you check every number.",
  },
];

const googleAdsAgencyContent = {
  path: "/google-ads-agency",
  pageClass: "googleAdsPage",
  seo: {
    title: "Google Ads Agency for D2C Brands | GrowBrandz",
    description: "GrowBrandz is a Google Ads agency for D2C brands in India. We manage Search, Shopping, and Performance Max ads, starting with your product feed.",
  },
  faqTitle: "Google Ads questions D2C founders ask",
  faqs: faqItems,
  campaignServices,
  campaignFits,
  feedServices,
  profitMetrics,
  budgetSteps,
  ownershipPoints,
  agencyOptions,
  d2cCategories,
};
  return googleAdsAgencyContent;
}

function loadMetaAds() {
const targetingChanges = [
  {
    label: "Reads the ad",
    title: "Meta now finds buyers by reading your ads",
    text: "Meta's delivery system looks at your images, videos, and words to decide who is likely to buy. An ad that speaks clearly to one type of buyer reaches that buyer, so every ad needs a clear message.",
    image: metaReadsAds,
    alt: "Sponsored Meta ad showing how delivery reads the ad text, image, and keywords",
  },
  {
    label: "Needs variety",
    title: "Fewer ad sets, more different ads",
    text: "Detailed audience stacks matter less now, so accounts run fewer and broader ad sets. What matters is having ads with different ideas, because Meta treats near-identical ads as one.",
    image: fewerAdSets,
    alt: "Meta ads dashboard with one broad ad set and four different creative angles",
  },
  {
    label: "Advantage+",
    title: "Advantage+ is now the default setup",
    text: "New sales campaigns start with Advantage+ switched on, and the old Advantage+ Shopping campaigns are now part of Advantage+ Sales. It works well when tracking and creative are strong, so those two decide your results.",
    image: advantageDefault,
    alt: "Meta campaign setup with Advantage+ sales selected as the default",
  },
];

const managementServices = [
  {
    icon: "prospect",
    title: "Prospecting for new customers",
    text: "Reach people who have not bought from you yet, using ads that give them a clear reason to try your product.",
  },
  {
    icon: "catalogue",
    title: "Catalogue ads for every product",
    text: "Dynamic ads pull products from your catalogue and show each shopper the items they are most likely to want.",
  },
  {
    icon: "retarget",
    title: "Retargeting visitors and buyers",
    text: "Bring back people who viewed a product, added it to their cart, or bought before, with a message that fits where they are.",
  },
  {
    icon: "reels",
    title: "Reels and video ads",
    text: "Short vertical videos made for the way people scroll on Instagram and Facebook, with the product shown in the first few seconds.",
  },
  {
    icon: "creator",
    title: "Creator and partnership ads",
    text: "Run ads through a creator's own account so the ad looks like a recommendation. This works together with our D2C influencer marketing.",
    link: {
      to: "/d2c-influencer-marketing",
      label: "Explore influencer marketing",
    },
  },
  {
    icon: "tracking",
    title: "Conversion tracking and reporting",
    text: "Pixel and Conversions API events are checked so every order is counted once and traced to the ad that brought it.",
  },
];

const agencyRoles = [
  {
    mark: "Goal",
    title: "We set the goal and budget",
    text: "Meta works toward the goal you give it. We choose one that matches your profit, such as purchases or purchase value, and set a budget the system can learn from.",
  },
  {
    mark: "Ads",
    title: "We supply ads worth showing",
    text: "The AI can only pick from the ads you provide, so we bring different ideas, formats, and hooks for each type of buyer.",
  },
  {
    mark: "Data",
    title: "We fix the data it learns from",
    text: "Meta learns from the orders you report, so we check that your tracking is complete and accurate.",
  },
  {
    mark: "Profit",
    title: "We judge results on profit",
    text: "Meta's own numbers show Meta's view of your sales, so we compare them with your margins and your store's sales before deciding where money goes.",
  },
];

const creativeFrames = [
  {
    title: "Product photos and short videos",
    text: "Clean product shots and short clips made for phones, including model shoots when the product needs them.",
  },
  {
    title: "Creator and UGC-style ads",
    text: "Real-looking videos from creators and customers, which often feel more trustworthy than polished studio ads.",
  },
  {
    title: "Different ideas, not small tweaks",
    text: "Each batch covers different problems, benefits, and buyer types, because changing only a colour or a headline counts as the same ad.",
  },
  {
    title: "A hook for each type of buyer",
    text: "The first few seconds are written for one specific person, so Meta can match the ad to the right audience.",
  },
  {
    title: "AI tools with a human check",
    text: "AI helps us make variations faster, and a person checks every claim, price, and offer before an ad goes live.",
  },
  {
    title: "Fresh ads before old ones tire",
    text: "New ads are added on a regular schedule, so results do not drop when people have seen the same ad too often.",
  },
];

const trackingSteps = [
  {
    title: "Conversions API set up properly",
    text: "Orders are sent from your store's server to Meta, so ad blockers and browser settings do not hide your sales.",
  },
  {
    title: "Pixel and server events matched",
    text: "Browser and server events are matched, so Meta can connect each order to the right person.",
  },
  {
    title: "Each order counted once",
    text: "Duplicate events are removed, so one purchase is never counted twice, which would make results look better than they are.",
  },
  {
    title: "Profit checked beyond Meta's ROAS",
    text: "Your margins and your store's own sales are the final check, not only the numbers inside Ads Manager.",
  },
];

const indiaPlans = [
  {
    icon: "reels",
    title: "Reels and Stories first",
    text: "Ads are made in vertical video for Reels and Stories, so they fit the way people scroll on a phone.",
  },
  {
    icon: "whatsapp",
    title: "Click-to-WhatsApp for quick questions",
    text: "Shoppers can tap an ad and start a WhatsApp chat to ask about size, price, or delivery. This connects to our D2C WhatsApp marketing.",
    link: {
      to: "/d2c-whatsapp-marketing",
      label: "Explore WhatsApp marketing",
    },
  },
  {
    icon: "regional",
    title: "Regional language ads",
    text: "Ads in Hindi, Tamil, and other regional languages reach shoppers in Tier 2 and Tier 3 cities, where much of D2C growth is coming from.",
  },
  {
    icon: "festive",
    title: "Festive peaks planned early",
    text: "Diwali and big sale days bring more competition for the same shoppers, so ads, offers, and budgets are prepared well before the rush.",
  },
];

const ownershipPoints = [
  {
    icon: "owner",
    title: "Your business portfolio is in your name",
    text: "Your Meta Business portfolio, ad account, and Pixel are set up under your business. GrowBrandz is added as a partner with your approval, so you stay the owner.",
  },
  {
    icon: "data",
    title: "Your audiences and data stay with you",
    text: "Customer lists, custom audiences, and ad history belong to you, so you could hand the account to anyone and lose nothing.",
  },
  {
    icon: "view",
    title: "You see every ad and every rupee",
    text: "You get view access to Ads Manager and a clear report, so you can check what is running and what it costs at any time.",
  },
];

const d2cCategories = [
  {
    icon: "fmcg",
    title: "FMCG & Consumer Brands",
    text: "Bundles and refill reminders work well in catalogue ads and retargeting for products that people buy again and again.",
  },
  {
    icon: "food",
    title: "Food & Beverage",
    text: "Short taste, recipe, and unboxing videos show the product in use, and festive offers are planned early.",
  },
  {
    icon: "health",
    title: "Health & Wellness",
    text: "Meta has strict rules on health claims and before-and-after images, so ads are written to follow them.",
  },
  {
    icon: "fashion",
    title: "Fashion & Apparel",
    text: "Try-on videos, styling Reels, and catalogue ads by size and colour help shoppers picture the product.",
  },
  {
    icon: "lifestyle",
    title: "Lifestyle & Consumer Products",
    text: "Gifting and everyday-use creative, with collection ads that let shoppers browse several products at once.",
  },
];

const faqItems = [
  {
    question: "Is a Facebook ads agency the same as a Meta ads agency?",
    answer:
      "Yes, they do the same job. Meta is the company that owns Facebook and Instagram, and its ads run on both from one platform. A Meta advertising agency, a Facebook ads agency, and Facebook advertising agencies or companies all describe the same work, and Instagram ads sit in the same account.",
  },
  {
    question: "How much should D2C brands spend on Meta ads?",
    answer:
      "Spend enough to get steady purchases, because Meta's system learns best with around 50 orders a week. Multiply the orders you want by what you can pay for one order. For example, if you can pay ₹300 per order and want 200 orders a month, a budget near ₹60,000 a month is a sensible start.",
  },
  {
    question: "Why does my Meta ROAS not match my store sales?",
    answer:
      "Meta's ROAS only counts what Meta can see and credits to its own ads, so it often differs from your store's real sales. The gap comes from attribution windows, missing tracking, and sales that came through other channels. We compare both sets of numbers and decide using your store's own sales.",
  },
  {
    question: "How many different ads does my store need each month?",
    answer:
      "Aim for different ideas, not more copies of one idea. Meta groups near-identical ads together, so a new crop or headline counts as the same ad. A handful of fresh concepts each month, each aimed at a different type of buyer, works better than many small variations.",
  },
  {
    question: "How long do Meta ads take to work?",
    answer:
      "Most D2C accounts need a few weeks of testing before results settle, because Meta needs time and orders to learn. Early signs often show in the first couple of weeks, and steady results usually follow after one to two months.",
  },
  {
    question: "Who owns my Meta ad account?",
    answer:
      "You own it, because your Meta Business portfolio, ad account, and Pixel are set up under your business. GrowBrandz is added as a partner with your approval, and you can remove access at any time and keep your data.",
  },
  {
    question: "How do I choose the best Facebook ads agency for D2C?",
    answer:
      "Look for a Facebook ads agency that works with D2C brands, makes its own creative, shows real results from stores like yours, and lets you own your ad account. The best Facebook ads agency for you is one that explains how it uses Advantage+ and creative testing in plain words.",
  },
  {
    question: "Can you run Meta ads and Google Ads together for my store?",
    answer:
      "Yes, they work well together, because Meta ads find new buyers by showing them your product, while Google ads catch people who are already searching for it. Running both from one plan lets your budget move to whichever is paying back.",
  },
];

const metaAdsAgencyContent = {
  path: "/meta-ads-agency",
  pageClass: "metaAdsPage",
  seo: {
    title: "Meta Ads Agency for D2C Brands | GrowBrandz",
    description: "GrowBrandz is a Meta ads agency for D2C brands in India. We make the creative, run Facebook and Instagram ads, and track every order.",
  },
  faqTitle: "Meta ads questions D2C founders ask",
  faqs: faqItems,
  storiesTitle: "Explore our growth stories",
  storiesLead: "",
  targetingChanges,
  managementServices,
  agencyRoles,
  creativeFrames,
  trackingSteps,
  indiaPlans,
  ownershipPoints,
  d2cCategories,
};
  return metaAdsAgencyContent;
}

function loadSocialMedia() {
const reasons = [
  {
    title: "Posts that look good but give no reason to buy",
    text: "A nice photo does not tell a shopper why your product is better or what to do next. Every post we plan has one clear message and one clear next step.",
  },
  {
    title: "No link between the post and the store",
    text: "If a viewer has to search for your product, most will give up. We add product tags, links, and clear calls to action so a post leads straight to the right page.",
  },
  {
    title: "Content made for the brand, not the buyer",
    text: "Posts about your team and your logo rarely help a shopper decide. We build content around the questions, doubts, and wishes your buyers actually have.",
  },
];

const services = [
  {
    title: "Content strategy built on your buyers",
    text: "We study your customers, your competitors, and your best products, then plan the topics and formats that suit them.",
  },
  {
    title: "Reels and short video",
    text: "Short videos that show your product in use, answer common questions, and keep people watching to the end.",
  },
  {
    title: "Creator and customer content",
    text: "Posts from creators and real customers show your product in real life, which builds trust faster than brand posts alone.",
  },
  {
    title: "Community and replies",
    text: "Comments and messages are answered quickly and in your brand's voice, because a fast reply often decides whether someone buys.",
  },
  {
    title: "Instagram and Facebook shops",
    text: "Your products are tagged in posts and set up in your shop, so shoppers can go from a post to checkout in a few taps.",
  },
  {
    title: "Reporting that links posts to orders",
    text: "You see which posts bring visitors and orders to your store, not just which ones got likes.",
  },
];

const contentMix = [
  {
    title: "Discover: content that reaches new people",
    text: "Reels, trends, and useful tips that introduce your brand to people who do not know you yet.",
  },
  {
    title: "Trust: proof that your product works",
    text: "Reviews, creator posts, results, and behind-the-scenes stories that remove doubt.",
  },
  {
    title: "Decide: content that helps them choose",
    text: "Product demos, comparisons, and answers to common questions that help a shopper pick with confidence.",
  },
  {
    title: "Return: reasons to come back",
    text: "Offers, restock alerts, and new launches that bring past buyers back for another order.",
  },
];

const sellPoints = [
  {
    title: "People search on Instagram now",
    text: "Shoppers type what they need into Instagram's search, so captions, profile names, and on-screen text use the words your buyers look for.",
  },
  {
    title: "The first three seconds decide everything",
    text: "Short videos win or lose attention almost immediately, so every Reel opens with the product, a question, or a result.",
  },
  {
    title: "Shopping tags shorten the path to buy",
    text: "Tagged products let a shopper go from a post to your product page in one tap, which means fewer steps and fewer drop-offs.",
  },
];

const metrics = [
  {
    title: "Reach that matches your buyers",
    text: "Whether your posts reach the kind of people who buy from you, not just a large number of people.",
  },
  {
    title: "Saves and shares, not just likes",
    text: "Saves and shares show that people found a post useful enough to keep or pass on.",
  },
  {
    title: "Visits and orders from social",
    text: "How many people click through to your store and how many of them order, tracked by link.",
  },
  {
    title: "Which content earns the most",
    text: "The topics and formats that bring the best results, so next month's plan leans on them.",
  },
];

const categories = [
  {
    title: "FMCG & Consumer Brands",
    text: "Everyday-use videos, simple recipes, and bundle offers that fit into daily life.",
  },
  {
    title: "Food & Beverage",
    text: "Close-up food videos, recipes, and festive content that make people hungry and ready to order.",
  },
  {
    title: "Health & Wellness",
    text: "Educational posts and honest stories, written carefully to follow platform rules on health claims.",
  },
  {
    title: "Fashion & Apparel",
    text: "Styling Reels, try-ons, and lookbooks that show how clothes look and fit on real people.",
  },
  {
    title: "Lifestyle & Consumer Products",
    text: "Gifting ideas, home setups, and everyday-use content that shows the product in a real setting.",
  },
];

const faqs = [
  {
    question: "Which platforms should a D2C brand focus on?",
    answer:
      "Most D2C brands start with Instagram, because it combines short video, shopping tags, and creators, and then add Facebook and YouTube Shorts as they grow. The right mix depends on where your buyers spend their time.",
  },
  {
    question: "How long does social media marketing take to show results?",
    answer:
      "Reach and engagement often improve in the first one to two months, while steady orders usually take three months or more, because trust builds slowly. Results depend on your product, your price, and how consistently you post.",
  },
  {
    question: "Do you run ecommerce social media marketing ads as well?",
    answer:
      "Yes. Organic posts build trust, and paid ads on Meta help you reach more people, so we plan both together.",
  },
  {
    question: "Who owns my social media accounts and content?",
    answer:
      "You do. Your accounts stay in your name, and GrowBrandz works through admin or partner access that you can remove at any time. The photos and videos made for your brand belong to your brand.",
  },
  {
    question: "How do I choose the best social media agency for my D2C brand?",
    answer:
      "Look for a social media agency that works with D2C brands, shows posts and results from stores like yours, and connects content to orders. The best agency explains its plan in plain words and gives you a clear monthly report.",
  },
];

const socialMediaContent = {
  path: "/social-media-marketing-agency",
  seo: {
    title: "Social Media Marketing Agency for D2C Brands",
    description:
      "GrowBrandz is a social media marketing agency for D2C brands in India. We plan, create, and post content that brings buyers to your store.",
  },
  faqTitle: "Social media marketing questions D2C founders ask",
  faqs,
  heroTitle: (
    <>
      Social media marketing agency
      <br />
      for D2C brands, built to sell
    </>
  ),
  heroLead:
    "GrowBrandz is a social media marketing agency for D2C brands in India. We plan your content, make it, post it, and connect it to your store, so your social media brings orders and not only likes. Good D2C social media marketing gives people a reason to follow, trust, and buy, and that is how we build every plan.",
  reasonsTitle: "Why most D2C social media pages do not sell",
  reasonsLead:
    "Most D2C brands post often but see few orders, and the cause is usually one of three problems. Here is what we see most.",
  reasons,
  servicesTitle: "Our social media marketing services for D2C brands",
  servicesLead:
    "Our social media marketing services cover everything a D2C brand needs to be found, trusted, and bought from on Instagram and Facebook. As a social media marketing company for ecommerce brands, we run them as one plan.",
  services,
  mixTitle: "A content mix that moves buyers from interest to order",
  mixLead:
    "Not every post should sell directly. A healthy D2C feed has four kinds of content, and each one has its own job.",
  contentMix,
  sellTitle: "How social media sells for your store in 2027",
  sellLead:
    "Social media is where many shoppers now find products, so how your content is found and shared matters more than ever.",
  sellPoints,
  metricsTitle: "How we measure social media results for D2C brands",
  metricsLead:
    "Likes are easy to count, but they do not show whether your social media marketing is working. We track four things instead.",
  metrics,
  auditTitle: "See what your social media could be selling",
  auditLead:
    "Share your Instagram handle and store link. We will review your recent posts and tell you the first three changes we would make to bring in more orders.",
  categoriesTitle: "How social media works for each D2C category",
  categoriesLead:
    "Buyers in each category follow and trust different kinds of content, so the plan is built around yours.",
  categories,
};

  return socialMediaContent;
}

function loadPersonalBranding() {
const reasons = [
  {
    title: "People want to know the person behind your business",
    text: "Your business tells people what you sell. Your personal brand tells them who you are, what you believe in, and why you started. Sharing your journey helps people connect with you beyond your products or services.",
  },
  {
    title: "Show people what you know",
    text: "You have years of experience, ideas and lessons worth sharing. Personal branding gives you a platform to share that knowledge and become a recognised voice in your industry.",
  },
  {
    title: "Build trust before people contact you",
    text: "People often check your LinkedIn profile, social media and online presence before starting a conversation. A clear and active personal brand gives them a reason to trust you.",
  },
  {
    title: "Create more business opportunities",
    text: "A strong personal brand can help you connect with potential customers, investors, partners, and other industry leaders. More people knowing your work can open doors to opportunities you may not find otherwise.",
  },
];

const services = [
  {
    title: "Personal brand strategy",
    text: "Before creating content, we understand who you are, what you do, and how you want people to see you. We define your personal brand voice, key topics, target audience, and content direction.",
  },
  {
    title: "LinkedIn profile building",
    text: "Your LinkedIn profile is often the first place people learn about your professional journey. We improve your headline, About section, experience, profile visuals, and overall presentation to make your profile clear and professional.",
  },
  {
    title: "Content planning and creation",
    text: "You do not have to think about what to post every day. We plan your monthly content calendar and create posts around your expertise, business journey, industry trends, and audience interests.",
  },
  {
    title: "Founder storytelling",
    text: "Your journey has stories worth sharing. From starting your business to handling challenges and learning important lessons, we turn your experiences into content that helps people connect with you.",
  },
  {
    title: "Reels and short videos",
    text: "Short videos help people understand your ideas in a simple and engaging way. We help with video ideas, scripts, editing and publishing for Instagram, LinkedIn and other platforms.",
  },
  {
    title: "YouTube content creation",
    text: "YouTube gives you space to explain your ideas in more detail. We help plan video topics, write scripts, edit videos and create content that showcases your knowledge and experience.",
  },
  {
    title: "Podcast and interview content",
    text: "Podcasts and interviews give you an opportunity to share your views and experiences with a wider audience. We help develop topics, prepare content and turn long conversations into shorter clips for social media.",
  },
  {
    title: "Personal brand photography",
    text: "Your photos are an important part of your online identity. We help plan professional photoshoots and create visuals that match your personality, work and brand image.",
  },
  {
    title: "Social media management",
    text: "Building a personal brand requires consistency. We manage your social media content, publishing schedule and audience engagement to keep your profiles active and connected with the right people.",
  },
  {
    title: "PR and media coverage",
    text: "Getting featured in relevant publications, industry platforms, and media outlets can increase your visibility. We help identify opportunities to share your expertise and business story with a wider audience.",
  },
  {
    title: "Personal branding website",
    text: "Give people one place to learn about you, your work and your achievements. We help create personal websites and portfolios that showcase your experience, expertise, media features, and contact details.",
  },
];

const audiences = [
  {
    title: "Founders and entrepreneurs",
    text: "You have built a business from an idea. Share the journey, decisions and lessons behind it. Founder personal branding helps people connect with the person building the company.",
  },
  {
    title: "CEOs and business leaders",
    text: "Your experience and leadership views can influence how people see your company. CEO personal branding helps you build industry recognition and connect with customers, employees, and business partners.",
  },
  {
    title: "D2C brand founders",
    text: "People love knowing the story behind the products they buy. Show your audience why you started your brand, how your products are made and what makes your business different.",
  },
  {
    title: "Startup founders",
    text: "Building a startup comes with new ideas, challenges and milestones. Share your journey, attract attention to your work and build connections with investors, customers and the startup community.",
  },
  {
    title: "Consultants and industry experts",
    text: "Your knowledge is your biggest strength. Share useful insights, answer common questions and show people why they should choose you for your expertise.",
  },
];

const platforms = [
  {
    title: "LinkedIn",
    text: "Build your professional identity, share industry knowledge, publish business insights and connect with other professionals, founders and decision-makers.",
  },
  {
    title: "Instagram",
    text: "Show the person behind the business through Reels, photos, stories and everyday moments. Make your personal brand more relatable and easier to connect with.",
  },
  {
    title: "YouTube",
    text: "Share detailed knowledge, business lessons, interviews, and video content. Help people understand your expertise through longer conversations.",
  },
  {
    title: "X (Formerly Twitter)",
    text: "Share quick thoughts, industry opinions, ideas and updates. Join conversations and connect with people who follow your industry.",
  },
  {
    title: "Podcasts and online media",
    text: "Reach people beyond your social media followers through interviews, guest appearances, and relevant media features.",
  },
];

const steps = [
  {
    title: "Understand your story",
    text: "We start by learning about you, your business, your experience, your goals and the audience you want to reach.",
  },
  {
    title: "Build your personal brand strategy",
    text: "We decide how you should be positioned, what you should be known for, and which platforms are best for your goals.",
  },
  {
    title: "Plan your content",
    text: "We create a content calendar with topics, post ideas, videos, and formats that match your expertise and audience interests.",
  },
  {
    title: "Create your content",
    text: "From writing posts and designing creatives to preparing video scripts and editing Reels, we take care of the content creation process.",
  },
  {
    title: "Publish and grow",
    text: "We publish content consistently, maintain your online presence and help you connect with your audience across selected platforms.",
  },
  {
    title: "Track your progress",
    text: "We review your content performance, audience growth, engagement and profile activity. Based on what works, we improve the next content plan.",
  },
];

const outcomes = [
  {
    title: "Become known in your industry",
    text: "Share your experience and ideas regularly to build recognition among people who follow your industry.",
  },
  {
    title: "Build trust and credibility",
    text: "Show people what you know through useful content, real experiences and consistent communication.",
  },
  {
    title: "Get more business enquiries",
    text: "When people understand your work and trust your expertise, they have more reasons to reach out and discuss business opportunities.",
  },
  {
    title: "Connect with the right people",
    text: "Build relationships with potential customers, investors, partners and other professionals who share your interests.",
  },
  {
    title: "Create new business opportunities",
    text: "A recognisable personal brand can lead to speaking opportunities, collaborations, partnerships, media features and new business connections.",
  },
];

const choosePoints = [
  {
    title: "Strategy that starts with you",
    text: "Every founder has a different story. We build your personal branding strategy around your experience, goals, personality, and industry.",
  },
  {
    title: "A team to plan and create your content",
    text: "From content ideas and writing to creative design and video editing, you get support across the content creation process.",
  },
  {
    title: "Content made for your business goals",
    text: "Whether you want to build industry authority, attract customers or create new connections, your content is planned around what you want to achieve.",
  },
  {
    title: "One team for all your branding needs",
    text: "From personal branding and social media to website development and digital marketing, GrowBrandz brings different marketing services together under one roof.",
  },
];

const faqs = [
  {
    question: "What does a personal branding agency do?",
    answer:
      "A personal branding agency helps you build and manage how people see you online. This includes defining your identity, creating content, managing social media, improving your online presence and sharing your expertise with the right audience.",
  },
  {
    question: "What services are included in personal branding?",
    answer:
      "Personal branding services can include personal brand strategy, LinkedIn optimisation, content creation, ghostwriting, video production, social media management, photography, PR and personal website development.",
  },
  {
    question: "Which platform is best for personal branding?",
    answer:
      "It depends on your goals and audience. LinkedIn is useful for professional networking and industry authority. Instagram works well for visual storytelling and short videos. YouTube is useful for sharing detailed knowledge and building an audience through video.",
  },
  {
    question: "How long does it take to build a personal brand?",
    answer:
      "Personal branding takes time and consistency. You may start seeing improvements in your content reach and engagement within the first few months. Building strong recognition, trust and authority usually takes longer.",
  },
  {
    question: "Do you create and manage social media content?",
    answer:
      "Yes. GrowBrandz can help with content planning, writing, creative design, video editing, publishing and social media management across your selected platforms.",
  },
  {
    question: "Do you offer personal branding for D2C founders?",
    answer:
      "Yes. GrowBrandz helps D2C founders share their business journey, product stories, industry knowledge, and personal experiences. We connect founder content with your wider D2C marketing goals.",
  },
  {
    question: "How much do personal branding services cost?",
    answer:
      "The cost depends on the services you need, the number of platforms you want to focus on, and how much content you require each month. Contact GrowBrandz to discuss your goals and get a suitable plan.",
  },
];

const personalBrandingContent = {
  path: "/personal-branding-agency",
  seo: {
    title: "Personal Branding Agency for Founders & CEOs | GrowBrandz",
    description:
      "Build a strong personal brand with GrowBrandz. We help founders and CEOs grow their online presence through strategy, content creation and social media.",
  },
  faqTitle: "Personal branding questions founders ask",
  faqs,
  heroTitle: (
    <>
      Personal branding agency
      <br />
      for founders and CEOs
    </>
  ),
  heroLead:
    "People connect with people, not just businesses. Your ideas, experience, and story can help people understand what you stand for and why they should trust you. GrowBrandz helps founders, CEOs and business leaders build a strong personal brand through content strategy, social media, storytelling and digital marketing.",
  reasonsTitle: "Why personal branding matters for founders",
  reasonsLead:
    "You may have built a great business, but how many people know the person behind it? Today, customers, investors, and business partners want to know who they are working with.",
  reasons,
  servicesTitle: "Our personal branding services",
  servicesLead:
    "GrowBrandz offers personal branding services that help you build your identity, share your expertise, and grow your online presence.",
  services,
  audiencesTitle: "Who we help",
  audiencesLead:
    "Personal branding is not limited to celebrities or influencers. Anyone with knowledge, experience, or a business worth sharing can build a strong personal brand. GrowBrandz works with different types of professionals to help them build a clear and recognisable online presence.",
  audiences,
  platformsTitle: "Where we build your personal brand",
  platformsLead:
    "Your audience may not be on just one platform. Each social media platform gives you a different way to share your story, connect with people and grow your presence.",
  platforms,
  stepsTitle: "How we build your personal brand",
  stepsLead:
    "You do not need to figure everything out yourself. GrowBrandz follows a clear process to understand your goals, plan your content, and build your presence step by step.",
  steps,
  outcomesTitle: "What can personal branding do for you?",
  outcomesLead:
    "Personal branding is a long-term investment in how people recognise and remember you. With the right strategy and consistent content, it can create value beyond your social media profiles.",
  outcomes,
  chooseTitle: "Why choose GrowBrandz for personal branding?",
  chooseLead:
    "You need more than someone to manage your social media posts. You need a team that understands your business, knows how to communicate your story, and creates content with a clear purpose.",
  choosePoints,
  ctaTitle: "Let's build your personal brand",
  ctaLead:
    "You have the experience, ideas and story. Now it is time to share them with the right audience.",
  ctaSupport:
    "Tell us about yourself, your business and what you want to achieve. GrowBrandz will help you plan the right approach to building your personal brand.",
};

  return personalBrandingContent;
}

const servicePageContent = {
  d2cPerformance: loadD2cPerformance(),
  d2cWhatsapp: loadD2cWhatsapp(),
  d2cInfluencer: loadD2cInfluencer(),
  ecommerceMarketing: loadEcommerceMarketing(),
  ecommerceWebsite: loadEcommerceWebsite(),
  shopifyWebsite: loadShopifyWebsite(),
  googleAds: loadGoogleAds(),
  metaAds: loadMetaAds(),
  socialMedia: loadSocialMedia(),
  personalBranding: loadPersonalBranding(),
};

export function getServicePageContent(page) {
  const content = servicePageContent[page];
  if (!content) {
    throw new Error(`Missing service page content for "${page}"`);
  }
  return content;
}
