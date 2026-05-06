import React, { useState, useEffect } from "react";

function SessionForm({ onClose, onSave, editingSession }) {
  const [form, setForm] = useState({
    technology: "",
    title: "",
    topic: "",
    videoType: "url",
    video: "",
    videoFile: null,
    date: "",
    duration: "",
  });

  useEffect(() => {
    if (editingSession) {
      setForm(editingSession);
    }
  }, [editingSession]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
  const {
    technology,
    title,
    topic,
    videoType,
    video,
    videoFile,
    date,
    duration,
  } = form;

  // Basic fields
  if (!technology || !title || !topic || !date || !duration) {
    alert("All fields are required!");
    return;
  }

  // Video validation (IMPORTANT FIX)
  if (videoType === "url" && !video) {
    alert("Please enter video URL!");
    return;
  }

  if (videoType === "file" && !videoFile) {
    alert("Please upload a video file!");
    return;
  }

  onSave(form);
};

  return (
    <div className="modal">
      <div className="modal-content">

        {/* Header */}
        <div className="modal-header">
          <h2>{editingSession ? "Edit Session" : "Add New Session"}</h2>
          <button onClick={onClose}>✕</button>
        </div>

        {/* Technology */}
        <label>Technology *</label>
        <select
          name="technology"
          value={form.technology}
          onChange={handleChange}
        >
          <option value="">Select</option>
          <option value="Java">Java</option>
          <option value="Python">Python</option>
          <option value="SQL">SQL</option>
          <option value="HTML">HTML</option>
          <option value="JS">JS</option>
        </select>

        {/* Title */}
        <label>Session Title *</label>
        <input
          name="title"
          placeholder="Session title"
          value={form.title}
          onChange={handleChange}
        />

        {/* Topic */}
        <label>Topic *</label>
        <input
          name="topic"
          placeholder="Topic"
          value={form.topic}
          onChange={handleChange}
        />

        {/* Video */}
        <label>Video *</label>

        <div className="video-toggle">
          <label>
            <input
              type="radio"
              checked={form.videoType === "url"}
              onChange={() =>
                setForm({
                  ...form,
                  videoType: "url",
                  video: "",
                  videoFile: null,
                })
              }
            />
            Video URL
          </label>

          <label>
            <input
              type="radio"
              checked={form.videoType === "file"}
              onChange={() =>
                setForm({
                  ...form,
                  videoType: "file",
                  video: "",
                  videoFile: null,
                })
              }
            />
            Upload Video
          </label>
        </div>

        {form.videoType === "url" ? (
          <input
            name="video"
            placeholder="Video URL"
            value={form.video}
            onChange={handleChange}
          />
        ) : (
          <input
            type="file"
            accept="video/*"
            onChange={(e) =>
              setForm({
                ...form,
                videoFile: e.target.files[0],
                video: e.target.files[0]?.name || "",
              })
            }
          />
        )}

        {/* Date + Duration */}
        <div className="row">
          <div>
            <label>Date *</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
            />
          </div>

          <div>
            <label>Duration *</label>
            <input
              name="duration"
              placeholder="Duration"
              value={form.duration}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="actions">
          <button className="primary" onClick={handleSubmit}>
            Save Session
          </button>
          <button className="cancel" onClick={onClose}>
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
}

export default SessionForm;