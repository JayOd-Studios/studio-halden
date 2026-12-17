"use client";

import { useId, useState } from "react";

export default function EnquiryForm() {
  const baseId = useId();
  const [form, setForm] = useState({
    projectType: "",
    place: "",
    size: "",
    message: ""
  });
  const [status, setStatus] = useState("idle");

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    if (status === "error") setStatus("idle");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.projectType.trim() || !form.place.trim() || !form.message.trim()) {
      setStatus("error");
      return;
    }
    setStatus("success");
  };

  const reset = () => {
    setForm({ projectType: "", place: "", size: "", message: "" });
    setStatus("idle");
  };

  if (status === "success") {
    return (
      <div className="enquiry enquiry-success" role="status">
        <p className="kicker">
          <span className="kicker-line" aria-hidden="true" />
          <span>Enquiry noted</span>
        </p>
        <p className="success-lead">
          Thank you. This sample form does not send or store anything — write
          to the studio address in the footer for a real reply.
        </p>
        <p className="success-body">
          A real studio would reply within a week, usually with two questions.
        </p>
        <button type="button" className="text-link" onClick={reset}>
          Write another enquiry
        </button>
      </div>
    );
  }

  const invalid = status === "error";

  return (
    <form className="enquiry" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <div className="field">
          <label className="field-label" htmlFor={`${baseId}-type`}>
            Project type
          </label>
          <div className="select-wrap">
            <select
              id={`${baseId}-type`}
              name="projectType"
              value={form.projectType}
              onChange={update("projectType")}
              aria-invalid={invalid && !form.projectType ? "true" : undefined}
              required
            >
              <option value="">Select one</option>
              <option value="House">House</option>
              <option value="Church">Church</option>
              <option value="Library or public building">
                Library or public building
              </option>
              <option value="Adaptive reuse">Adaptive reuse</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor={`${baseId}-place`}>
            Place
          </label>
          <input
            id={`${baseId}-place`}
            name="place"
            type="text"
            value={form.place}
            onChange={update("place")}
            placeholder="Town or site"
            autoComplete="address-level2"
            aria-invalid={invalid && !form.place.trim() ? "true" : undefined}
            required
          />
        </div>

        <div className="field">
          <label className="field-label" htmlFor={`${baseId}-size`}>
            Rough size
          </label>
          <input
            id={`${baseId}-size`}
            name="size"
            type="text"
            value={form.size}
            onChange={update("size")}
            placeholder="m², or not sure yet"
          />
        </div>
      </div>

      <div className="field field-message">
        <label className="field-label" htmlFor={`${baseId}-message`}>
          Message
        </label>
        <textarea
          id={`${baseId}-message`}
          name="message"
          rows={4}
          value={form.message}
          onChange={update("message")}
          placeholder="What are you building, and where?"
          aria-invalid={invalid && !form.message.trim() ? "true" : undefined}
          required
        />
      </div>

      <div className="form-foot">
        <button type="submit" className="submit-btn">
          <span>Send enquiry</span>
        </button>
        <p className="form-note">
          We reply within a week, usually with two questions. This sample form
          does not send or store anything.
        </p>
      </div>

      {invalid ? (
        <p className="form-error" role="alert">
          Add a project type, place and message before sending.
        </p>
      ) : null}
    </form>
  );
}
