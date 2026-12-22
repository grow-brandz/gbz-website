import { useEffect, useRef, useState } from "react";
import zamZamLogo from "../assets/brands/zam-zam.png";
import rioGrandeLogo from "../assets/brands/rio-grande.png";
import earsLogoImage from "../assets/brands/ears-lovingly.png";
import dripLogo from "../assets/brands/drip.png";
import veeVeeLogo from "../assets/brands/vee-vee.png";

const zamZamVideo = "/media/video/zam-zam.mp4";
const rioGrandeVideo = "/media/video/rio-grande.mp4";
const earsVideo = "/media/video/ears-lovingly.mp4";
const dripVideo = "/media/video/drip-dessert-lab.mp4";
const veeVeeVideo = "/media/video/vee-vee-house-of-cashews.mp4";

const stories = [
  {
    brand: "Zam Zam",
    logo: zamZamLogo,
    industry: "Food & Beverages",
    headline: "Turning store growth into stronger sales.",
    text: "We helped Zamzam strengthen its online presence and drive business growth through a focused digital marketing strategy.",
    stats: [
      { figure: "10–15%", label: "Increase in store sales" },
      { figure: "12.5K", label: "Followers, up from 9.8K" },
    ],
    video: zamZamVideo,
  },
  {
    brand: "Rio Grande",
    logo: rioGrandeLogo,
    industry: "Real Estate",
    headline: "Turning ad spend into a steady flow of leads.",
    text: "We ran targeted Meta Ads campaigns to help Rio reach potential customers and generate daily leads while managing advertising spend.",
    stats: [
      { figure: "15–20", label: "Potential leads generated per day" },
      { figure: "₹1,000–₹1,200", label: "Average daily ad spend" },
    ],
    video: rioGrandeVideo,
  },
  {
    brand: "Earslovingly",
    logo: earsLogoImage,
    industry: "Healthcare",
    headline: "Building visibility for a new brand.",
    text: "We focused on growing brand awareness through social media content, helping a new brand reach a wider audience and gain organic attention.",
    stats: [
      { figure: "40K", label: "Organic views on one video" },
      { figure: "New brand", label: "Building awareness and visibility" },
    ],
    video: earsVideo,
  },
  {
    brand: "Drip Dessert Lab",
    logo: dripLogo,
    industry: "Food & Beverages",
    headline: "Turning local visibility into more store visits.",
    text: "We helped Drip Dessert Lab improve its local brand visibility and attract more customers to its physical store.",
    stats: [
      { figure: "5–10%", label: "Increase in store footfall" },
      { figure: "Local visibility", label: "Greater awareness among potential customers" },
    ],
    video: dripVideo,
  },
  {
    brand: "Vee Vee - House Of Cashews",
    logo: veeVeeLogo,
    industry: "Food & Beverages",
    headline: "Growing brand visibility and organic enquiries.",
    text: "We helped Vee Vee House of Cashews strengthen brand and founder visibility across Tamil Nadu, creating more opportunities to attract organic enquiries.",
    stats: [
      { figure: "Tamil Nadu", label: "Increased regional brand visibility" },
      { figure: "Organic enquiries", label: "More opportunities to connect with potential customers" },
    ],
    video: veeVeeVideo,
  },
];

function StorySoundIcon({ muted }) {
  if (muted) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M4 9h3.2L12 5.2v13.6L7.2 15H4V9zm12.1 3 2.4-2.4 1.1 1.1L17.2 13.1l2.4 2.4-1.1 1.1-2.4-2.4-2.4 2.4-1.1-1.1 2.4-2.4-2.4-2.4 1.1-1.1 2.4 2.4z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 9h3.2L12 5.2v13.6L7.2 15H4V9zm9.5-1.6 1.6 1.3c.8.9 1.3 2.1 1.3 3.3s-.5 2.4-1.3 3.3l-1.6 1.3V7.4zm3.2-2.5 1.4 1.5c1.4 1.5 2.2 3.4 2.2 5.6s-.8 4.1-2.2 5.6l-1.4 1.5V4.9z"
        fill="currentColor"
      />
    </svg>
  );
}

function StoryPlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9.2 7.2v9.6L17.4 12 9.2 7.2z" fill="currentColor" />
    </svg>
  );
}

export function StoryShowcase() {
  const [active, setActive] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const featureRef = useRef(null);
  const story = stories[active];

  useEffect(() => {
    const video = featureRef.current;
    if (!video) return;
    video.muted = !soundOn;
    const play = video.play();
    if (play) play.catch(() => {});
  }, [soundOn, active]);

  const selectStory = (index) => {
    setActive(index);
    setSoundOn(false);
  };

  return (
    <div className="d2cStoryStage">
      <div className="d2cStoryLayout">
        <div className="d2cStoryList" role="tablist" aria-label="Growth stories">
          {stories.map((item, index) => (
            <button
              key={item.brand}
              type="button"
              role="tab"
              aria-selected={index === active}
              className={index === active ? "isActive" : ""}
              onClick={() => selectStory(index)}
            >
              <span className="d2cStoryBrand">
                <img src={item.logo} alt={`${item.brand} logo`} />
                <span>
                  <strong>{item.brand}</strong>
                  <small>{item.industry}</small>
                </span>
              </span>
              <span className="d2cStoryPlay">
                <StoryPlayIcon />
              </span>
            </button>
          ))}
        </div>

        <article className="d2cStoryFeature">
          <div className="d2cStoryVisual">
            <p className="d2cFeaturedBadge">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 3.4 14.2 9l5.8.5-4.5 3.8 1.4 5.8L12 16.2 7.1 19.1l1.4-5.8L4 9.5 9.8 9 12 3.4z"
                  fill="currentColor"
                />
              </svg>
              Featured story
            </p>
            <video
              ref={featureRef}
              key={story.brand}
              src={story.video}
              autoPlay
              muted={!soundOn}
              loop
              playsInline
              preload="metadata"
              aria-label={`${story.brand} growth story video`}
            />
            <button
              type="button"
              className="d2cStoryMute"
              aria-pressed={soundOn}
              aria-label={soundOn ? `Mute ${story.brand}` : `Unmute ${story.brand}`}
              onClick={() => setSoundOn((current) => !current)}
            >
              <StorySoundIcon muted={!soundOn} />
            </button>
            <div className="d2cStoryDots">
              {stories.map((item, index) => (
                <button
                  key={item.brand}
                  type="button"
                  className={index === active ? "isActive" : ""}
                  aria-label={`Show ${item.brand}`}
                  onClick={() => selectStory(index)}
                />
              ))}
            </div>
          </div>
          <div className="d2cStoryCopy">
            <div className="d2cStoryIdentity">
              <img src={story.logo} alt={`${story.brand} logo`} />
              <strong>{story.brand}</strong>
            </div>
            <div className="d2cStoryBody">
              <p className="d2cStoryIndustry">{story.industry}</p>
              <p className="d2cStoryHeadline">{story.headline}</p>
              <p>{story.text}</p>
              <div className="d2cStoryStats">
                {story.stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="d2cStoryFigure">{stat.figure}</p>
                    <p>{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

function GrowthStories({
  title = "Explore our D2C growth stories",
  lead = "A closer look at how we help D2C brands turn performance marketing into measurable business outcomes.",
}) {
  return (
    <section className="container d2cStories" id="growth-stories">
      <h2>{title}</h2>
      {lead ? <p className="d2cLead">{lead}</p> : null}
      <StoryShowcase />
    </section>
  );
}

export default GrowthStories;
