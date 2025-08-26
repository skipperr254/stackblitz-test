import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './main.css'; // custom styles

const fields = [
  { name: 'name' },
  { name: 'surname' },
  { name: 'email', type: 'email' },
  { name: 'gsmNumber' },
  { name: 'identityNumber' },
  { name: 'address' },
  { name: 'zipCode' },
  { name: 'contactName' },
  { name: 'city' },
  { name: 'country' },
];

export default function AnimatedCustomerForm({ onSubmit }) {
  const [values, setValues] = useState(
    fields.reduce((a, f) => ({ ...a, [f.name]: '' }), {})
  );

  const handleChange = (e) =>
    setValues({ ...values, [e.target.name]: e.target.value });

  return (
    <motion.form
      className="form-container"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(values);
      }}
    >
      {fields.map((f) => (
        <div
          className={`input-group ${values[f.name] ? 'filled' : ''}`}
          key={f.name}
        >
          <input
            type={f.type || 'text'}
            name={f.name}
            value={values[f.name]}
            onChange={handleChange}
            required
          />
          <label htmlFor={f.name}>{f.name}</label>
        </div>
      ))}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={'form-button'}
      >
        Submit
      </motion.button>
    </motion.form>
  );
}
