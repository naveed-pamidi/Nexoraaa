
import { useEffect, useState } from "react";
import {
    getSkills,
    addSkill,
    deleteSkill
} from "../services/api";
import "./Skills.css";

function Skills() {
    const [skills, setSkills] = useState([]);
    const [formData, setFormData] = useState({
        name: "",
        level: "Beginner",
    });
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    useEffect(() => {
        loadSkills();
    }, []);

    const loadSkills = async () => {
        try {
            const data = await getSkills();
            setSkills(Array.isArray(data) ? data : data?.results || []);
        } catch (error) {
            console.error(error);
            setMessage("Unable to load skills.");
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name.trim()) {
            setMessage("Please enter a skill name.");
            return;
        }

        setLoading(true);
        setMessage("");

        try {
            await addSkill({
                name: formData.name.trim(),
                level: formData.level,
            });

            setMessage("Skill added successfully!");
            setFormData({
                name: "",
                level: "Beginner",
            });

            await loadSkills();
        } catch (error) {
            console.error(error);
            setMessage("Failed to add skill.");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        setDeletingId(id);
        setMessage("");

        try {
            await deleteSkill(id);
            setSkills((previous) =>
                previous.filter((skill) => skill.id !== id)
            );
            setMessage("Skill deleted successfully!");
        } catch (error) {
            console.error(error);
            setMessage("Failed to delete skill.");
        } finally {
            setDeletingId(null);
        }
    };

    const getLevelClass = (level) => {
        const normalized = level?.toLowerCase();

        if (normalized === "advanced") return "advanced";
        if (normalized === "intermediate") return "intermediate";
        return "beginner";
    };

    const getLevelWidth = (level) => {
        const normalized = level?.toLowerCase();

        if (normalized === "advanced") return "100%";
        if (normalized === "intermediate") return "65%";
        return "30%";
    };

    return (
        <main className="skills-page">
            <div className="skills-container">

                {/* HERO SECTION */}
                <section className="skills-hero">
                    <div className="skills-hero-content">
                        <span className="skills-eyebrow">
                            ✦ YOUR PROFESSIONAL GROWTH
                        </span>

                        <h1>
                            Build your skills.
                            <span> Shape your future.</span>
                        </h1>

                        <p>
                            Track your abilities, showcase what you know,
                            and keep growing towards your dream career.
                        </p>

                        <div className="skills-hero-stats">
                            <div>
                                <strong>{skills.length}</strong>
                                <span>Skills added</span>
                            </div>
                            <div>
                                <strong>
                                    {skills.filter(
                                        (skill) =>
                                            skill.level?.toLowerCase() === "advanced"
                                    ).length}
                                </strong>
                                <span>Advanced skills</span>
                            </div>
                        </div>
                    </div>

                    <div className="skills-hero-image">
                        <img
                            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=85"
                            alt="Students learning and developing professional skills"
                        />
                        <div className="skills-image-label">
                            <span>✦</span>
                            Keep learning. Keep growing.
                        </div>
                    </div>
                </section>

                {/* INTRODUCTION */}
                <section className="skills-intro">
                    <div>
                        <span className="skills-section-tag">YOUR SKILL PROFILE</span>
                        <h2>Manage your abilities</h2>
                        <p>
                            Add your technical and professional skills
                            and keep your profile up to date.
                        </p>
                    </div>
                    <div className="skills-intro-icon">✧</div>
                </section>

                {/* ADD SKILL FORM */}
                <section className="skills-form-card">
                    <div className="skills-form-heading">
                        <div className="skills-form-icon">＋</div>
                        <div>
                            <h2>Add a new skill</h2>
                            <p>What have you learned recently?</p>
                        </div>
                    </div>

                    <form className="skills-form" onSubmit={handleSubmit}>
                        <div className="skill-input">
                            <label htmlFor="skill-name">Skill name</label>
                            <input
                                id="skill-name"
                                type="text"
                                name="name"
                                placeholder="e.g. Python, React, SQL"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                maxLength={100}
                            />
                        </div>

                        <div className="skill-input">
                            <label htmlFor="skill-level">Your proficiency level</label>
                            <select
                                id="skill-level"
                                name="level"
                                value={formData.level}
                                onChange={handleChange}
                            >
                                <option value="Beginner">Beginner</option>
                                <option value="Intermediate">Intermediate</option>
                                <option value="Advanced">Advanced</option>
                            </select>
                        </div>

                        <button
                            type="submit"
                            className="add-skill-button"
                            disabled={loading}
                        >
                            {loading ? "Adding..." : "＋ Add Skill"}
                        </button>
                    </form>
                </section>

                {message && (
                    <div className="skills-message" role="status">
                        <span>✦</span>
                        {message}
                    </div>
                )}

                {/* SKILLS LIST */}
                <section className="skills-list">
                    <div className="skills-list-heading">
                        <div>
                            <span className="skills-section-tag">YOUR COLLECTION</span>
                            <h2>Your skills</h2>
                            <p>
                                Every skill is another step towards your career goals.
                            </p>
                        </div>
                        <span className="skills-count">
                            {skills.length} {skills.length === 1 ? "SKILL" : "SKILLS"}
                        </span>
                    </div>

                    {skills.length === 0 ? (
                        <div className="empty-skills">
                            <img
                                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85"
                                alt="A student studying at a desk"
                            />
                            <h3>Your journey starts here!</h3>
                            <p>
                                Add your first skill and start building
                                your professional profile.
                            </p>
                        </div>
                    ) : (
                        <div className="skill-cards">
                            {skills.map((skill, index) => (
                                <article
                                    className={`skill-card skill-card-${index % 4}`}
                                    key={skill.id}
                                >
                                    <div className="skill-card-top">
                                        <div className="skill-letter">
                                            {skill.name?.charAt(0)?.toUpperCase() || "S"}
                                        </div>

                                        <span
                                            className={`skill-level ${getLevelClass(skill.level)}`}
                                        >
                                            {skill.level}
                                        </span>
                                    </div>

                                    <h3>{skill.name}</h3>

                                    <div className="skill-progress-info">
                                        <span>Proficiency</span>
                                        <strong>{skill.level}</strong>
                                    </div>

                                    <div
                                        className="skill-progress-track"
                                        role="progressbar"
                                        aria-label={`${skill.name} proficiency`}
                                        aria-valuemin="0"
                                        aria-valuemax="100"
                                        aria-valuenow={
                                            parseInt(getLevelWidth(skill.level), 10)
                                        }
                                    >
                                        <div
                                            className="skill-progress-fill"
                                            style={{
                                                width: getLevelWidth(skill.level),
                                            }}
                                        />
                                    </div>

                                    <button
                                        type="button"
                                        className="delete-skill-button"
                                        onClick={() => handleDelete(skill.id)}
                                        disabled={deletingId === skill.id}
                                    >
                                        {deletingId === skill.id
                                            ? "Deleting..."
                                            : "Delete skill"}
                                    </button>
                                </article>
                            ))}
                        </div>
                    )}
                </section>

                {/* BOTTOM BANNER */}
                <section className="skills-bottom-banner">
                    <div>
                        <span>✦ NEXORA CAREER GROWTH</span>
                        <h2>Small improvements create big opportunities.</h2>
                        <p>
                            Keep learning new skills and move closer to
                            your professional goals.
                        </p>
                    </div>
                    <div className="skills-banner-decoration">✧</div>
                </section>

            </div>
        </main>
    );
}

export default Skills;
