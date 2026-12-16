import {Link} from 'react-router-dom'; 
import '../css/HomePage.css';
import creatorAvatar from '../data/Snapchat-1931925957.jpg';
import emailIcon from '../data/gmail.png';
import githubIcon from '../data/github.png';
import linkedinIcon from '../data/linkedin.png';
export function HomePage() {
  return (
    <div className="home-page">
      <h1 className="home-title">Studying Algorithms</h1>
      <div className="link-container">
        <Link to="/algorithm" className="link-blocks">
          <div className="link-blocks__header">
            <span className="link-blocks__name">Go to Algorithm Page</span>
            <span className="link-blocks__arrow">→</span>
          </div>
          <p className="link-blocks__description">Learn about different algorithmic approaches and techniques. <b>Due to Editor limitations, some examples and code provided must be in JavaScript.</b></p>
        </Link>
        <Link to="/data-structures" className="link-blocks">
          <div className="link-blocks__header">
            <span className="link-blocks__name">Go to Data Structures</span>
            <span className="link-blocks__arrow">→</span>
          </div>
          <p className="link-blocks__description">Explore various data structures and their applications.</p>
        </Link>
        <Link to="/data-design-patterns" className="link-blocks">
          <div className="link-blocks__header">
            <span className="link-blocks__name">Go to Design Patterns</span>
            <span className="link-blocks__arrow">→</span>
          </div>
          <p className="link-blocks__description">Discover common data patterns and their use cases.</p>
        </Link>
      </div>

      <div className="about-section">
        <h2>About This Project</h2>
        <p>Welcome to the Algorithms Study Guide! This resource is designed to help you learn and master various algorithmic concepts and data structures.
        I started this project while I was looking for jobs and realized there wasn't a comprehensive resource available for learning algorithms and data structures.</p>
        <p>I learn the best when I am able to repeat and try to write the code myself. Although it is limited right now, the concepts are the same.
          I hope you find this guide helpful in your journey to understand and apply algorithms effectively. In the future, I plan to expand this resource with more examples and support for other programming languages.</p>
        <div className="about-creator">
          <h3>Created by: HaydenCreates</h3>

          <div className="creator-info">
            <p>Hi, I'm Hayden! I created this project to help others learn algorithms and data structures in a more interactive way. I graduated from Western Kentucky University with a degree in Computer Science and Chinese. Currently working on this as a side project.</p>
            <img src={creatorAvatar} alt="Creator's Avatar" className="creator-avatar" />
          </div>
          <div className="creator-contact">
            <a href="mailto:emmayizhuyoung@gmail.com">
              <img src={emailIcon} alt="Email Icon" />
            </a>
            <a href="https://github.com/HaydenCreates" target="_blank" rel="noopener noreferrer">
              <img src={githubIcon} alt="GitHub Icon" />
            </a>
            <a href="https://www.linkedin.com/in/emma-grace-yizhu-young-500604301" target="_blank" rel="noopener noreferrer">
              <img src={linkedinIcon} alt="LinkedIn Icon" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}