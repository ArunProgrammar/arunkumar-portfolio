export default function About() {
  return (
    <section className="section" id="about">
      <div className="section__head">
        <p className="eyebrow">About</p>
        <h2>Product work, with an interest in how the frontend actually behaves.</h2>
      </div>
      <div className="about">
        <div className="prose">
          <p>
            I am a Frontend Engineer with approximately 2 years of professional
            experience at Zoho, working on a Learning Management System. My day-to-day
            work is JavaScript, React.js, and Ember.js: reusable components, state,
            API integration, and interfaces that have to hold up in a real product.
          </p>
          <p>
            I am not only translating screens into markup. I want to understand why a
            screen behaves the way it does — how the browser handles the work, how the
            application talks to the server, and how to keep that experience reliable
            when requests are slow, cancelled, or fail.
          </p>
          <p>
            I am actively strengthening React and JavaScript fundamentals and widening
            my frontend engineering knowledge, especially around browser behavior,
            asynchronous operations, debugging, and performance. I am looking for
            product engineering work where I can take on harder technical problems and
            keep growing as a Frontend Engineer.
          </p>
        </div>
        <ul className="traits">
          <li>
            <h3>Problem-solving mindset</h3>
            <p>I look for why something happens before settling on a workaround.</p>
          </li>
          <li>
            <h3>Frontend systems thinking</h3>
            <p>
              Browser internals, caching, network failures, API cancellation, and
              reliability are the parts of frontend work I want to understand more
              deeply.
            </p>
          </li>
          <li>
            <h3>Product engineering</h3>
            <p>
              Maintainable components, clear state, and behavior that still makes sense
              outside a happy path.
            </p>
          </li>
          <li>
            <h3>Continuous learning</h3>
            <p>
              Strengthening React and JavaScript, and building a clearer model of how
              frontend applications work.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
