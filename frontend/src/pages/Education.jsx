
import { useEffect, useState } from "react";
import {
    getEducation,
    addEducation,
    deleteEducation,
} from "../services/api";
import "./Education.css";

function Education() {
    const emptyForm = {
        institution: "",
        degree: "",
        field_of_study: "",
        start_year: "",
        end_year: "",
        description: "",
    };

    const [education, setEducation] = useState([]);
    const [formData, setFormData] = useState(emptyForm);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    useEffect(() => {
        loadEducation();
    }, []);

    const loadEducation = async () => {
        try {
            const data = await getEducation();
            setEducation(
                Array.isArray(data) ? data : data.results || []
            );
        } catch (error) {
            console.error(
                "Load education error:",
                error.response?.status,
                error.response?.data || error.message
            );
            setMessage(
                "Unable to load education. Please check your login."
            );
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        const payload = {
            institution: formData.institution.trim(),
            degree: formData.degree.trim(),
            field_of_study: formData.field_of_study.trim(),
            start_year: Number(formData.start_year),
            end_year: formData.end_year
                ? Number(formData.end_year)
                : null,
            description: formData.description.trim(),
        };

        if (
            !payload.institution ||
            !payload.degree ||
            !payload.start_year
        ) {
            setMessage(
                "Please enter institution, degree, and start year."
            );
            return;
        }

        if (
            payload.end_year !== null &&
            payload.end_year < payload.start_year
        ) {
            setMessage(
                "End year cannot be earlier than start year."
            );
            return;
        }

        setLoading(true);

        try {
            await addEducation(payload);

            setMessage("Education added successfully!");
            setFormData({ ...emptyForm });

            await loadEducation();
        } catch (error) {
            console.error(
                "Education save failed:",
                error.response?.status,
                error.response?.data || error.message
            );

            const status = error.response?.status;
            const data = error.response?.data;

            let details = "";

            if (data && typeof data === "object") {
                details = Object.entries(data)
                    .map(([field, errors]) => {
                        const text = Array.isArray(errors)
                            ? errors.join(", ")
                            : typeof errors === "object"
                            ? JSON.stringify(errors)
                            : String(errors);

                        return `${field}: ${text}`;
                    })
                    .join(" | ");
            } else {
                details =
                    data || error.message || "Unknown error";
            }

            setMessage(
                `Failed to add education${status ? ` (HTTP ${status})` : ""}: ${details}`
            );
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        setMessage("");
        setDeletingId(id);

        try {
            await deleteEducation(id);
            setEducation((previous) =>
                previous.filter((item) => item.id !== id)
            );
            setMessage("Education deleted successfully!");
        } catch (error) {
            console.error(
                "Delete education error:",
                error.response?.status,
                error.response?.data || error.message
            );

            setMessage(
                `Failed to delete education: ${
                    JSON.stringify(error.response?.data) ||
                    error.message
                }`
            );
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <main className="education-page">
            <div className="education-container">

                {/* PAGE HERO */}
                <section className="education-hero">
                    <div className="education-hero-content">
                        <span className="education-eyebrow">
                            <span className="education-eyebrow-line" />
                            YOUR JOURNEY STARTS HERE
                        </span>

                        <h1>
                            Your education.
                            <em> Your foundation.</em>
                        </h1>

                        <p>
                            Build a strong professional profile by
                            showcasing your academic journey,
                            qualifications, and achievements.
                        </p>

                        <div className="education-hero-stats">
                            <div>
                                <strong>{education.length}</strong>
                                <span>Qualifications added</span>
                            </div>

                            <span className="education-stat-divider" />

                            <div>
                                <strong>01</strong>
                                <span>Build your future</span>
                            </div>
                        </div>
                    </div>

                    <div className="education-hero-image">
                        <img
                            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=90"
                            alt="University graduates celebrating"
                        />

                        <div className="education-image-overlay" />

                        <div className="education-image-caption">
                            <span className="education-image-icon">
                                ✦
                            </span>
                            <span>
                                <strong>Invest in your future</strong>
                                <small>Every qualification matters</small>
                            </span>
                        </div>
                    </div>
                </section>

                {/* FORM SECTION */}
                <section className="education-main-grid">
                    <div className="education-form-card">
                        <div className="education-card-heading">
                            <div>
                                <span className="education-section-label">
                                    ACADEMIC DETAILS
                                </span>
                                <h2>Add your education</h2>
                                <p>
                                    Enter your qualification details below.
                                </p>
                            </div>

                            <span className="education-heading-icon">
                                ✎
                            </span>
                        </div>

                        <form
                            className="education-form"
                            onSubmit={handleSubmit}
                        >
                            <div className="education-grid">
                                <div className="education-input">
                                    <label htmlFor="institution">
                                        Institution *
                                    </label>
                                    <input
                                        id="institution"
                                        type="text"
                                        name="institution"
                                        placeholder="College / University"
                                        value={formData.institution}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="education-input">
                                    <label htmlFor="degree">
                                        Degree *
                                    </label>
                                    <input
                                        id="degree"
                                        type="text"
                                        name="degree"
                                        placeholder="e.g. MCA, B.Tech, B.Com"
                                        value={formData.degree}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="education-input">
                                    <label htmlFor="field_of_study">
                                        Field of Study
                                    </label>
                                    <input
                                        id="field_of_study"
                                        type="text"
                                        name="field_of_study"
                                        placeholder="e.g. Computer Science"
                                        value={formData.field_of_study}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="education-input">
                                    <label htmlFor="start_year">
                                        Start Year *
                                    </label>
                                    <input
                                        id="start_year"
                                        type="number"
                                        name="start_year"
                                        placeholder="2023"
                                        min="1900"
                                        max="2100"
                                        value={formData.start_year}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="education-input">
                                    <label htmlFor="end_year">
                                        End Year
                                    </label>
                                    <input
                                        id="end_year"
                                        type="number"
                                        name="end_year"
                                        placeholder="2026 (optional)"
                                        min="1900"
                                        max="2100"
                                        value={formData.end_year}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="education-input education-description">
                                <label htmlFor="description">
                                    Description
                                </label>
                                <textarea
                                    id="description"
                                    name="description"
                                    placeholder="Add achievements, coursework, projects, or other academic details..."
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows="4"
                                />
                            </div>

                            <button
                                type="submit"
                                className="add-button"
                                disabled={loading}
                            >
                                {loading ? (
                                    "Saving..."
                                ) : (
                                    <>
                                        <span>+</span>
                                        Add Education
                                    </>
                                )}
                            </button>
                        </form>

                        {message && (
                            <p
                                className={`education-message ${
                                    message.toLowerCase().includes(
                                        "successfully"
                                    )
                                        ? "success"
                                        : "error"
                                }`}
                                role="status"
                            >
                                {message}
                            </p>
                        )}
                    </div>

                    {/* SIDE INFORMATION */}
                    <aside className="education-side-card">
                        <div className="education-side-icon">✦</div>

                        <span className="education-section-label">
                            PROFILE BUILDING
                        </span>

                        <h2>Make your qualifications stand out.</h2>

                        <p>
                            Employers use your education details to
                            understand your academic background and
                            qualifications.
                        </p>

                        <div className="education-tips">
                            <div>
                                <span>01</span>
                                <p>Enter your official institution name.</p>
                            </div>

                            <div>
                                <span>02</span>
                                <p>Choose the correct degree and study field.</p>
                            </div>

                            <div>
                                <span>03</span>
                                <p>Add achievements and relevant projects.</p>
                            </div>
                        </div>

                        <div className="education-side-footer">
                            NEXORA · BUILD YOUR FUTURE
                        </div>
                    </aside>
                </section>

                {/* EDUCATION HISTORY */}
                <section className="education-list-section">
                    <div className="education-list-heading">
                        <div>
                            <span className="education-section-label">
                                YOUR ACADEMIC JOURNEY
                            </span>
                            <h2>Your education history</h2>
                            <p>
                                All your saved qualifications in one place.
                            </p>
                        </div>

                        <span className="education-count">
                            {education.length}{" "}
                            {education.length === 1
                                ? "QUALIFICATION"
                                : "QUALIFICATIONS"}
                        </span>
                    </div>

                    {education.length === 0 ? (
                        <div className="education-empty">
                            <div className="education-empty-icon">＋</div>
                            <h3>No education added yet</h3>
                            <p>
                                Add your first qualification using the form
                                above. Your academic journey starts here.
                            </p>
                        </div>
                    ) : (
                        <div className="education-list">
                            {education.map((item) => (
                                <article
                                    className="education-item"
                                    key={item.id}
                                >
                                    <div className="education-item-icon">
                                        ✦
                                    </div>

                                    <div className="education-item-content">
                                        <h3>{item.degree}</h3>

                                        <h4>{item.institution}</h4>

                                        {item.field_of_study && (
                                            <p className="education-field">
                                                {item.field_of_study}
                                            </p>
                                        )}

                                        <span className="education-years">
                                            {item.start_year} –{" "}
                                            {item.end_year || "Present"}
                                        </span>

                                        {item.description && (
                                            <p className="education-item-description">
                                                {item.description}
                                            </p>
                                        )}
                                    </div>

                                    <button
                                        type="button"
                                        className="delete-button"
                                        onClick={() =>
                                            handleDelete(item.id)
                                        }
                                        disabled={deletingId === item.id}
                                    >
                                        {deletingId === item.id
                                            ? "Deleting..."
                                            : "Delete"}
                                    </button>
                                </article>
                            ))}
                        </div>
                    )}
                </section>

                {/* FOOTER */}
                <footer className="education-footer">
                    <strong>NEXORA.</strong>
                    <span>
                        Your education is the beginning of your story.
                    </span>
                </footer>
            </div>
        </main>
    );
}

export default Education;
