import React, { useState, useEffect } from "react";

export default function About() {
    const [modalData, setModalData] = useState(null);
    const [activeValue, setActiveValue] = useState("accessible");

    const values = [
        { id: "accessible", title: "Accessible Education", description: "Breaking barriers so every student has access." },
        { id: "inclusive", title: "Inclusive Community", description: "Creating a space where young girls feel supported." },
        { id: "skills", title: "Real World Skills", description: "Building confidence through real programming experience." },
        { id: "leaders", title: "Future Leaders", description: "Empowering the next generation of women in tech." }
    ];

    const mentorData = {
        director1: { name: "Director 1", position: "Co-Director", initials: "AD", bio: "[Admin: Add bio here]" },
        director2: { name: "Director 2", position: "Co-Director", initials: "BD", bio: "[Admin: Add bio here]" },
        chair1: { name: "Chair 1", position: "Program Chair", initials: "C1", bio: "[Admin: Add bio here]" },
        chair2: { name: "Chair 2", position: "Curriculum Chair", initials: "C2", bio: "[Admin: Add bio here]" },
        chair3: { name: "Chair 3", position: "Outreach Chair", initials: "C3", bio: "[Admin: Add bio here]" },
        chair4: { name: "Chair 4", position: "Events Chair", initials: "C4", bio: "[Admin: Add bio here]" },
        chair5: { name: "Chair 5", position: "Marketing Chair", initials: "C5", bio: "[Admin: Add bio here]" },
        chair6: { name: "Chair 6", position: "Finance Chair", initials: "C6", bio: "[Admin: Add bio here]" },
        chair7: { name: "Chair 7", position: "Technology Chair", initials: "C7", bio: "[Admin: Add bio here]" },
        chair8: { name: "Chair 8", position: "Logistics Chair", initials: "C8", bio: "[Admin: Add bio here]" }
    };

    function openModal(id) {
        setModalData(mentorData[id]);
    }

    function closeModal() {
        setModalData(null);
    }

    useEffect(() => {
        function onKey(e) {
            if (e.key === "Escape") closeModal();
        }
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, []);

    return (
        <>
            {/* ALL CSS */}
            <style>{`
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body { font-family: 'Inter', sans-serif; line-height: 1.6; color: #333; }

                .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }

                /* HERO */
                .hero {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    padding: 80px 20px;
                    text-align: center;
                }
                .hero h1 { font-size: 3em; margin-bottom: 20px; }
                .subtitle { font-size: 1.2em; max-width: 800px; margin: 0 auto; line-height: 1.8; }

                /* ABOUT SECTION */
                .about-section { padding: 60px 20px; background: white; }
                .section-title { text-align: center; font-size: 2.8em; margin-bottom: 20px; font-weight: 700; }
                .about-wrapper {
                    display: grid;
                    grid-template-columns: 1fr 1.5fr 1fr;
                    gap: 40px;
                    align-items: center;
                    max-width: 1400px;
                    margin: 0 auto;
                }

                .stat-box {
                    text-align: center;
                    padding: 30px 20px;
                    background: #f8f9fa;
                    border-radius: 15px;
                    box-shadow: 0 5px 15px rgba(0,0,0,0.05);
                }
                .stat-number {
                    font-size: 3em;
                    font-weight: 700;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
                .stat-label { color: #666; margin-top: 10px; font-size: 0.95em; }

                .about-image {
                    width: 100%;
                    border-radius: 20px;
                    box-shadow: 0 15px 40px rgba(0,0,0,0.15);
                }
                .about-caption { text-align: center; color: #999; margin-top: 10px; }

                .mission-text {
                    max-width: 800px;
                    margin: 40px auto 0;
                    text-align: center;
                    color: #666;
                    line-height: 1.8;
                }

                /* CORE VALUES */
                .core-values { padding: 80px 20px; background: #f8f9fa; }
                .section-subtitle { text-align: center; max-width: 800px; margin: 0 auto; color: #666; }

                .values-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
                    gap: 20px;
                    margin-top: 40px;
                }

                .value-card {
                    background: white;
                    border-radius: 14px;
                    padding: 20px;
                    border: 2px solid transparent;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.05);
                    text-align: left;
                    cursor: pointer;
                    transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
                }
                .value-card:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(0,0,0,0.08); }
                .value-card.active { border-color: #764ba2; box-shadow: 0 16px 40px rgba(118,75,162,0.15); }

                .value-chip {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    background: linear-gradient(135deg, #667eea, #764ba2);
                    color: white;
                    border-radius: 999px;
                    padding: 8px 14px;
                    font-weight: 700;
                    margin-bottom: 12px;
                    font-size: 0.9em;
                }

                .value-title { font-size: 1.2em; font-weight: 700; margin-bottom: 8px; color: #1a1a2e; }
                .value-description { color: #555; }

                .value-detail {
                    background: white;
                    border-radius: 16px;
                    padding: 24px;
                    margin-top: 24px;
                    box-shadow: 0 16px 40px rgba(0,0,0,0.08);
                    border: 1px solid #e4e4e7;
                }
                .value-detail h3 { margin-bottom: 10px; color: #764ba2; }
                .value-detail p { color: #444; }

                /* MENTORSHIP SECTION */
                .mentorship-section { padding: 60px 20px; background: white; }
                .mentorship-description { text-align: center; max-width: 800px; margin: 0 auto 40px; color: #666; }

                .mentors-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 30px;
                }

                .mentor-card {
                    background: white;
                    border-radius: 10px;
                    padding: 20px;
                    text-align: center;
                    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
                    cursor: pointer;
                    transition: 0.3s;
                }
                .mentor-card:hover { transform: translateY(-5px); }

                .mentor-image {
                    width: 120px; height: 120px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #667eea, #764ba2);
                    margin: 0 auto 15px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-size: 2em;
                }

                .mentor-name { font-size: 1.2em; font-weight: 700; }
                .mentor-position { color: #764ba2; margin-bottom: 5px; }

                /* CURRICULUM */
                .curriculum-section {
                    padding: 80px 20px;
                    background: linear-gradient(135deg, #1a1a2e, #16213e);
                    color: white;
                }
                .bio-box {
                    background: rgba(255,255,255,0.1);
                    padding: 40px;
                    border-radius: 20px;
                    max-width: 900px;
                    margin: 40px auto;
                    text-align: center;
                    line-height: 1.8;
                }

                .curriculum-layout { display: flex; gap: 50px; }
                .topics-side, .approach-side { flex: 1; }

                .topics-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 15px;
                }
                .topic-pill {
                    background: rgba(255,255,255,0.15);
                    padding: 12px 20px;
                    border-radius: 30px;
                    text-align: center;
                }

                .approach-card {
                    background: rgba(255,255,255,0.1);
                    padding: 25px;
                    border-radius: 15px;
                    margin-bottom: 15px;
                }
                .approach-card h4 { color: #ffd5e5; margin-bottom: 10px; }

                /* MODAL */
                .modal {
                    position: fixed;
                    inset: 0;
                    background: rgba(0,0,0,0.7);
                    display: flex;
                    justify-content: center;
                    align-items: start;
                    padding-top: 80px;
                }
                .modal-content {
                    background: white;
                    padding: 30px;
                    border-radius: 15px;
                    width: 95%;
                    max-width: 500px;
                    position: relative;
                }
                .close-btn {
                    position: absolute;
                    right: 15px;
                    top: 10px;
                    cursor: pointer;
                    font-size: 2rem;
                }
                .modal-mentor-image {
                    width: 150px;
                    height: 150px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #667eea, #764ba2);
                    margin: 0 auto 20px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-size: 2.5rem;
                    color: white;
                }

                /* RESPONSIVE */
                @media(max-width: 900px){
                    .about-wrapper {
                        grid-template-columns: 1fr;
                        text-align:center;
                    }
                    .curriculum-layout { flex-direction:column; }
                    .topics-grid { grid-template-columns:1fr; }
                }
            `}</style>

            {/* HERO */}
            <div className="hero">
                <h1>About <span style={{ color: "#ffd5e5" }}>SWE++</span></h1>
                <p className="subtitle">
                    Our mission is to bridge the gender gap in technology and empower middle school girls.
                </p>
            </div>

            {/* ABOUT SECTION */}
            <div className="about-section">
                <div className="container">
                    <h2 className="section-title">Our Mission</h2>

                    <div className="about-wrapper">
                        <div>
                            <div className="stat-box">
                                <div className="stat-number">100%</div>
                                <div className="stat-label">Free Program</div>
                            </div>
                        </div>

                        <div className="about-center">
                            <img className="about-image" src="https://via.placeholder.com/600x400/667eea/ffffff?text=SWE%2B%2B+Team" />
                            <p className="about-caption">FY26 SWE++ Team @ SJSU</p>
                        </div>

                        <div>
                            <div className="stat-box">
                                <div className="stat-number">10</div>
                                <div className="stat-label">Week Duration</div>
                            </div>
                        </div>
                    </div>

                    <div style={{ textAlign: "center", marginTop: "40px" }}>
                        <div className="stat-box" style={{ display: "inline-block", minWidth: "200px" }}>
                            <div className="stat-number">1:8</div>
                            <div className="stat-label">Mentor to Student Ratio</div>
                        </div>
                    </div>

                    <p className="mission-text">
                        SWE++ is a FREE 10-week program designed to introduce middle school girls to computer science through hands-on learning.
                    </p>
                </div>
            </div>

            {/* CORE VALUES */}
            <div className="core-values">
                <div className="container">
                    <h2 className="section-title">Our Core <span style={{ color: "#764ba2" }}>Values</span></h2>
                    <p className="section-subtitle">Everything we do is guided by accessibility and inclusion.</p>

                    <div className="values-grid">
                        {values.map((value, index) => (
                            <button
                                key={value.id}
                                className={`value-card ${activeValue === value.id ? "active" : ""}`}
                                onClick={() => setActiveValue(value.id)}
                            >
                                <span className="value-chip">#{index + 1} Value</span>
                                <div className="value-title">{value.title}</div>
                                <div className="value-description">{value.description}</div>
                            </button>
                        ))}
                    </div>

                    <div className="value-detail">
                        <h3>{values.find((v) => v.id === activeValue)?.title}</h3>
                        <p>{values.find((v) => v.id === activeValue)?.description}</p>
                    </div>
                </div>
            </div>

            {/* MENTORS */}
            <div className="mentorship-section">
                <div className="container">
                    <h2 className="section-title">Meet Our <span style={{ color: "#764ba2" }}>Mentors</span></h2>
                    <p className="mentorship-description">Our program pairs middle school students with supportive SJSU mentors.</p>

                    <div className="mentors-grid">
                        {Object.keys(mentorData).map((id) => (
                            <div key={id} className="mentor-card" onClick={() => openModal(id)}>
                                <div className="mentor-image">{mentorData[id].initials}</div>
                                <div className="mentor-name">{mentorData[id].name}</div>
                                <div className="mentor-position">{mentorData[id].position}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CURRICULUM */}
            <div className="curriculum-section">
                <div className="container">
                    <h2 className="section-title">Curriculum <span style={{ color: "#ffd5e5" }}>Overview</span></h2>

                    <div className="bio-box">
                        SWE++ learners explore foundational coding concepts through interactive lessons.
                    </div>

                    <div className="curriculum-layout">
                        <div className="topics-side">
                            <h3>What We Cover</h3>
                            <div className="topics-grid">
                                {[
                                    "Data Types","Variables","Printing","Math Operators","String Concatenation",
                                    "Casting","User Input","Comparison Operators","If Statements","Nested Conditionals",
                                    "While Loops","For Loops","Functions"
                                ].map((topic) => (
                                    <div key={topic} className="topic-pill">{topic}</div>
                                ))}
                            </div>
                        </div>

                        <div className="approach-side">
                            <h3>Learning Approach</h3>
                            <div className="approach-card">
                                <h4>Project-Based Learning</h4>
                                <p>Students build real projects to reinforce concepts.</p>
                            </div>
                            <div className="approach-card">
                                <h4>Collaborative Environment</h4>
                                <p>A supportive community of mentors, volunteers, and learners.</p>
                            </div>
                            <div className="approach-card">
                                <h4>Mentorship Focus</h4>
                                <p>Each student receives focused guidance from an SJSU mentor.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* MODAL */}
            {modalData && (
                <div className="modal" onClick={(e) => e.target.className === "modal" && closeModal()}>
                    <div className="modal-content">
                        <span className="close-btn" onClick={closeModal}>&times;</span>
                        <div className="modal-mentor-image">{modalData.initials}</div>
                        <h2 style={{ textAlign: "center" }}>{modalData.name}</h2>
                        <p style={{ textAlign: "center", color: "#764ba2" }}>{modalData.position}</p>
                        <p className="modal-bio">{modalData.bio}</p>
                    </div>
                </div>
            )}
        </>
    );
}
