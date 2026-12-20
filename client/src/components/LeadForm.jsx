import { useState } from "react";

const initialValues = {
  name: "",
  contact: "",
  serviceType: "",
  quoteAmount: "",
  notes: "",
};

function LeadForm({ onCreateLead, submitting }) {
  const [values, setValues] = useState(initialValues);

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const lead = {
      ...values,
      quoteAmount: values.quoteAmount === "" ? undefined : Number(values.quoteAmount),
    };

    if (await onCreateLead(lead)) {
      setValues(initialValues);
    }
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit}>
      <div className="section-heading">
        <div>
          <p className="eyebrow">New opportunity</p>
          <h2>Add a lead</h2>
        </div>
        <span className="form-hint">Fields marked * are required</span>
      </div>

      <div className="form-grid">
        <label>
          Client name *
          <input
            autoComplete="organization"
            name="name"
            onChange={updateField}
            placeholder="e.g. Acme Tooling"
            required
            value={values.name}
          />
        </label>
        <label>
          Contact *
          <input
            autoComplete="email"
            name="contact"
            onChange={updateField}
            placeholder="Email or phone number"
            required
            value={values.contact}
          />
        </label>
        <label>
          Service *
          <input
            name="serviceType"
            onChange={updateField}
            placeholder="e.g. Website design"
            required
            value={values.serviceType}
          />
        </label>
        <label>
          Quote amount
          <div className="amount-input">
            <span aria-hidden="true">₹</span>
            <input
              min="0"
              name="quoteAmount"
              onChange={updateField}
              placeholder="0"
              type="number"
              value={values.quoteAmount}
            />
          </div>
        </label>
        <label className="notes-field">
          Notes
          <input
            name="notes"
            onChange={updateField}
            placeholder="Context or next steps"
            value={values.notes}
          />
        </label>
        <button className="button button-primary submit-button" disabled={submitting} type="submit">
          {submitting ? "Adding…" : "Add lead"}
          {!submitting && <span aria-hidden="true">+</span>}
        </button>
      </div>
    </form>
  );
}

export default LeadForm;
