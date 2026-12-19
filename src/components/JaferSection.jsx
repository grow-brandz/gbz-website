import LottieLoop from "./lottiecomp";

function JaferSection({ story, onBook }) {
  return (
    <section className="ceoSection">
      <div className="container row">
        <div className="imageSide">
          <img
            className="homeceoFloat1"
            src="https://ik.imagekit.io/growbrandz/homeabout1.png"
            alt="Creative elements representing D2C brand building"
          />
          {story?.linkedin_id?.url ? (
            <a
              href={story.linkedin_id.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                className="homeceoImage"
                src="https://ik.imagekit.io/growbrandz/tr:f-auto/ceoImage.png"
                alt={story?.team_member_name || "Jafer, Chief executive officer"}
              />
            </a>
          ) : (
            <img
              className="homeceoImage"
              src="https://ik.imagekit.io/growbrandz/tr:f-auto/ceoImage.png"
              alt={story?.team_member_name || "Jafer, Chief executive officer"}
            />
          )}
          <LottieLoop
            src={() => import("../assets/lotties/right-arrow.json")}
            className="homeceoFloat2"
          />
        </div>
        <div className="contentSide">
          <div className="ceoHeading">
            {story?.heading ||
              "We are passionate about creative ideas that actually make sense."}
          </div>
          <p>
            {story?.paragraph ||
              "Growbrandz was built with one clear belief. Creativity should solve real business problems. After working closely with founders and fast growing D2C brands, we saw a gap between beautiful work and work that truly drives digital sales growth. So we built a team that thinks in strategy, performance, and long term ecommerce revenue growth, not just visuals. We partner closely with brands, understand their goals deeply, and work as an extension of their team to help them scale with clarity and confidence."}
          </p>
          <button type="button" className="button2" onClick={onBook}>
            Let&apos;s talk
          </button>
        </div>
      </div>
      <img
        className="homeceoExtra1"
        src="https://ik.imagekit.io/growbrandz/tr:f-auto/ceo1.png"
        alt="D2C marketing and ecommerce strategy visual element"
      />
      <img
        className="homeceoExtra2"
        src="https://ik.imagekit.io/growbrandz/tr:f-auto/ceo2.png"
        alt="Brand growth and performance marketing illustration"
      />
      <img
        className="homeceoExtra3"
        src="https://ik.imagekit.io/growbrandz/tr:f-auto/ceo3.png"
        alt="Creative process behind ecommerce marketing campaigns"
      />
      <img
        className="homeceoExtra4"
        src="https://ik.imagekit.io/growbrandz/tr:f-auto/ceo4.png"
        alt="Design and strategy supporting online store growth"
      />
      <img
        className="homeceoExtra5"
        src="https://ik.imagekit.io/growbrandz/tr:f-auto/ceo5.png"
        alt="Team collaboration for D2C performance marketing"
      />
    </section>
  );
}

export default JaferSection;
