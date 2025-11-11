import './content.css'
import { useState } from 'react'

function Content() {
    const sayHello = (event) => {
        alert('Hello, World!');
        console.log(event);
    }

    const displayName = (name, event) => {
        alert(`My name is ${name}`);
        console.log(name);
        console.log(event);
    }

    const state = useState('newwwwwwwwwww content');
    const [userName, setUserName] = useState('Mostafa');
    console.log(state);

    // let h1Content = "Hello content";
    const changeContent = () => {
        state[1]('Changed content');
        // h1Content = "Changed content";
        // console.log(h1Content);
    }

    // Dark mode
    const [isDark, setTheme] = useState(false);
    const toggleTheme = () => {
        setTheme(!isDark);
    }
    console.log(isDark);

    // onChange
    const [newName, setNewName] = useState('Mostafa');
    const handleChange = (event) => {
        setNewName(event.target.value);
    }


    const [names, setNames] = useState(['Mostafa', 'Ahmed', 'Ali']);

    const [task, setTask] = useState('');
    const [tasks, setTasks] = useState([]);

    const addTask = () => {
        tasks.push(task);
        setTasks([...tasks]);
    }



    return (
        <main className="content" style={{ backgroundColor: isDark ? '#333' : '#fff', color: isDark ? '#fff' : '#000' }}>
            <button onClick={sayHello}>event</button>
            <button onClick={(event) => displayName('John Doe', event)}>name</button>

            <h1>
                hello  {state[0]}
            </h1>
            <button onClick={changeContent}>change h1 content</button>

            <h1>
                hello  {userName}
            </h1>
            <button onClick={() => setUserName('New User')}>change h1 content</button>


            <button onClick={toggleTheme}>
                theme ☀️🌑
            </button>


            {/* onChange */}
            <h1>
                hello  {newName}
            </h1>
            <input type="text" value={newName} placeholder='Enter your name' onChange={handleChange} />
            <button onClick={() => setNewName('Ahmed')}>
                change name
            </button>


            {
                names.map((name, index) =>
                    <>
                        <h1 key={index}> {name}</h1>
                    </>
                )
            }

            {/* to do list */}
            <div style={{ marginTop: '20px' }}></div>
            <input type="text" placeholder='Task title' value={task} onChange={(e) => setTask(e.target.value)} />
            <br />
            <button onClick={addTask}>Add Task</button>
            <ul>
                {
                    tasks.map((t, index) =>
                        <li key={index}>{t}</li>
                    )
                }
            </ul>
        </main>
    )
}

export default Content