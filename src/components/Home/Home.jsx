import { Link } from "react-router-dom";
import {  ArrowUpRight, Rabbit , Club, Book , Snowflake } from "lucide-react";
import "./Home.css";

const lessons = [
  {
    slug: "wo-ist-mein-hase",
    title: "Wo ist mein Hase?",
    description: "Lerne neue Wörter in dieser Deutschlektion.",
    icon: Rabbit,
    number: "01",
  },
   {
    slug: "spiele",
    title: "Spielen wir Karten?",
    description: "Lerne neue Wörter in dieser Deutschlektion.",
    icon: Club,
    number: "02",
  },
  {
    slug: "dino-lies",
    title: "Dino, lies bitte!",
    description: "Lerne neue Wörter in dieser Deutschlektion.",
    icon: Book,
    number: "03",
  },
  {
    slug: "schneemann",
    title: "Das ist ein Schneemann",
    description: "Lerne neue Wörter in dieser Deutschlektion.",
    icon: Snowflake,
    number: "04",
  },
  {
    slug: "schneemann-des",
    title: "Das ist ein Schneemann 2",
    description: "Lerne neue Sätze in dieser Deutschlektion.",
    icon: Snowflake,
    number: "05",
  }
];

function Home() {
  return (
    <div className="page-layout">
      <main className="home-main">
      

        <section className="lessons-section">
          <div className="section-heading">
            <div>
              <h2>Die Lektionen</h2>
              <p>Wähle eine Lektion aus und fang an zu lernen.</p>
            </div>

            <span className="lesson-count">
              {lessons.length} Lektion 
            </span>
          </div>

          <div className="lessons-grid">
            {lessons.map((lesson) => {
              const Icon = lesson.icon;

              return (
                <Link
                  to={`/${lesson.slug}`}
                  className="lesson-card"
                  key={lesson.slug}
                >
                  <div className="lesson-card-top">
                    <div className="lesson-icon">
                      <Icon size={26} />
                    </div>

                    <span className="lesson-number">
                      {lesson.number}
                    </span>
                  </div>

                  <h3>{lesson.title}</h3>
                  <p>{lesson.description}</p>

                  <div className="lesson-link">
                    <span>Lektion entdecken</span>
                    <ArrowUpRight size={18} />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>

   
    </div>
  );
}

export default Home;