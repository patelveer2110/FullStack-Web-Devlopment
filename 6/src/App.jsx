import { useState } from 'react';
import './App.css';
import VoiceInput from './VoiceInput.jsx';
function App() {
  const [pendingtask, setPendingTask] = useState([]);
  const [completedTask, setCompletedTask] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [editIndex, setEditIndex] = useState(null);
  const [editType, setEditType] = useState(null); // 'pending' or 'completed'
  const [editText, setEditText] = useState('');

  const addTask = () => {
    if (inputValue.trim() === '') return;
    setPendingTask([...pendingtask, inputValue]);
    setInputValue('');
  };

  const completeTask = (index) => {
    const task = pendingtask[index];
    setCompletedTask([...completedTask, task]);
    setPendingTask(pendingtask.filter((_, i) => i !== index));
  };

  const deletePendingTask = (index) => {
    setPendingTask(pendingtask.filter((_, i) => i !== index));
  };

  const deleteCompletedTask = (index) => {
    setCompletedTask(completedTask.filter((_, i) => i !== index));
  };

  const editTask = (index, type) => {
    const task = type === 'pending' ? pendingtask[index] : completedTask[index];
    setEditIndex(index);
    setEditType(type);
    setEditText(task);
  };

  const saveEdit = () => {
    if (editType === 'pending') {
      const updated = [...pendingtask];
      updated[editIndex] = editText;
      setPendingTask(updated);
    } else {
      const updated = [...completedTask];
      updated[editIndex] = editText;
      setCompletedTask(updated);
    }
    setEditIndex(null);
    setEditType(null);
    setEditText('');
  };
  const handleVoiceText = (text) => {
    setInputValue(text);
  };

  return (
    <>
    <h1>Get things Done</h1>
      <input
        type="text"
        name="taskname"
        id="taskname"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={addTask} className="add-btn">Add Task</button>
       <VoiceInput onVoiceInput={handleVoiceText} className='voice-btn' />
      <div className="task-container">
        <div className="task-section">

          <h2>Pending Tasks</h2>
          <div className="task-list">
            {pendingtask.map((item, index) => (
              <div className="task-item" key={index}>
                {editIndex === index && editType === 'pending' ? (
                  <>
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                    />
                    <button onClick={saveEdit} title="Save">Save</button>
                  </>
                ) : (
                  <>
                  <div className="content">

                    {item}
                  </div>
                    <div className="task-actions">
                      <button onClick={() => editTask(index, 'pending')} title="Edit">&#9998;</button>
                      <button onClick={() => deletePendingTask(index)} title="Delete">&#10060;</button>
                      <button onClick={() => completeTask(index)} title="Complete">✔️</button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>

        </div>
        <div className="task-section">

          <h2>Completed Tasks</h2>
          <div className="task-list">
            {completedTask.map((item, index) => (
              <div className="task-item" key={index}>
                {editIndex === index && editType === 'completed' ? (
                  <>
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                    />
                    <button onClick={saveEdit} title="Save">Save</button>
                  </>
                ) : (
                  <>
                    <div className="content">

                    {item}
                  </div>
                    <div className="task-actions">
                      <button onClick={() => editTask(index, 'completed')} title="Edit">&#9998;</button>
                      <button onClick={() => deleteCompletedTask(index)} title="Delete">&#10060;</button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
