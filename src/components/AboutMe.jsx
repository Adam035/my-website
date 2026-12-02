import Bar from "./Bar";
import '../styles/Page.css'

const AboutMe = () => {
    return (
        <div>
            <Bar />
            <main className='container'>
                <hr className='separator' />
                <h1 className='title'>About me</h1>
                <hr className='separator' />
                <p>I’m a software engineer and a cybersecurity student at&nbsp;
                    <a href="https://www.pw.edu.pl" target="_blank"
                       rel="noopener noreferrer">Warsaw University of
                        Technology</a>. I enjoy building reliable, well-designed
                    systems and exploring the intersection of software
                    development and security, particularly cryptography,
                    authentication, and authorization. I value rigorous
                    testing and draw on test-driven development, clean
                    architecture, and domain-driven design in my work. I use
                    this website to share projects I build in my spare time
                    and what I learn along the way.</p>
                <hr className='separator' />
            </main>
        </div>
    );
};

export default AboutMe;
