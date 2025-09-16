// src/components/UserForm.js
import React from 'react';
import { Form, Control, Errors, actions } from 'react-redux-form';
import { useDispatch } from 'react-redux';

function UserForm() {
  const dispatch = useDispatch();
  

  const required = (val) => val && val.length;
  const isEmail = (val) =>
     /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(val);


  const handleSubmit = (values) => {
    alert('Form submitted!\n' + JSON.stringify(values, null, 2));
  };


  const handleReset = () => {
    dispatch(actions.reset('user'));
  };

  return (
    <Form model="user" onSubmit={handleSubmit}>
      {/* Name Field */}
      <div style={{ marginBottom: '1rem' }}>
        <label>Name:</label>
        <Control.text
          model=".name"
          placeholder="Enter your name"
          validators={{ required }}
        />
        <Errors
          model=".name"
          show="touched"
          messages={{ required: 'Name is required.' }}
        />
      </div>

      {/* Email Field */}
      <div style={{ marginBottom: '1rem' }}>
        <label>Email:</label>
        <Control.text
          model=".email"
          placeholder="Enter your email"
          validators={{ required, isEmail }}
        />
        <Errors
          model=".email"
          show="touched"
          messages={{
            required: 'Email is required.',
            isEmail: 'Invalid email address.',
          }}
        />
      </div>

      {/* Buttons */}
      <button type="submit">Submit</button>
      <button type="button" onClick={handleReset} style={{ marginLeft: '10px' }}>
        Reset
      </button>
    </Form>
  );
}

export default UserForm;
