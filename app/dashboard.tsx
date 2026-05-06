import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { openai } from "../lib/openai";

export default function Dashboard() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");

  async function fetchTasks() {
    const user = (await supabase.auth.getUser()).data.user;

    if (!user) return;

    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (!error) {
      setTasks(data);
    }
  }

  async function addTask() {
    if (!title) return;

    const user = (await supabase.auth.getUser()).data.user;

    if (!user) return;

    const { error } = await supabase.from("tasks").insert([
      {
        title,
        priority,
        due_date: dueDate,
        status: "Planned",
        completed: false,
        user_id: user.id,
      },
    ]);

    if (!error) {
      setTitle("");
      setPriority("Medium");
      setDueDate("");
      fetchTasks();
    }
  }

  async function generateSubtasks(taskTitle: string) {

    try {

      const completion = await openai.chat.completions.create({
        model: "gpt-4.1-mini",
        messages: [
          {
            role: "system",
            content:
              "You are a productivity assistant that breaks tasks into short actionable subtasks.",
          },
          {
            role: "user",
            content: `Break this task into subtasks: ${taskTitle}`,
          },
        ],
      });

      alert(completion.choices[0].message.content);

    } catch (error) {

      console.log(error);

      alert(JSON.stringify(error));

    }
  }

  async function deleteTask(id: string) {
    await supabase.from("tasks").delete().eq("id", id);

    fetchTasks();
  }

  async function toggleComplete(id: string, completed: boolean) {
    await supabase
      .from("tasks")
      .update({ completed: !completed })
      .eq("id", id);

    fetchTasks();
  }

  async function logout() {
    await supabase.auth.signOut();

    window.location.href = "/";
  }

  function priorityColor(priority: string) {
    switch (priority) {
      case "High":
        return "text-red-400";
      case "Medium":
        return "text-yellow-400";
      case "Low":
        return "text-green-400";
      default:
        return "text-white";
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex">

      {/* Sidebar */}
      <div className="w-64 border-r border-white/10 p-6 flex flex-col justify-between">

        <div>

          <h1 className="text-3xl font-bold mb-10 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            Schedulo
          </h1>

          <div className="space-y-4">

            <button className="w-full text-left p-4 rounded-2xl bg-white/10">
              Dashboard
            </button>

            <button className="w-full text-left p-4 rounded-2xl hover:bg-white/10 transition">
              Calendar
            </button>

            <button className="w-full text-left p-4 rounded-2xl hover:bg-white/10 transition">
              AI Assistant
            </button>

          </div>

        </div>

        <button
          onClick={logout}
          className="w-full p-4 rounded-2xl bg-red-500/20 text-red-400 hover:bg-red-500/30 transition"
        >
          Logout
        </button>

      </div>

      {/* Main */}
      <div className="flex-1 p-10">

        <h1 className="text-5xl font-bold mb-2">
          Dashboard 🚀
        </h1>

        <p className="text-gray-400 mb-10">
          Organize your tasks smarter with AI.
        </p>

        {/* Add Task */}
        <div className="bg-white/5 border border-white/10 p-6 rounded-3xl mb-10">

          <div className="flex gap-4 mb-4">

            <input
              type="text"
              placeholder="Task title..."
              className="flex-1 p-4 rounded-2xl bg-white/10 border border-white/10 outline-none"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="p-4 rounded-2xl bg-white/10 border border-white/10 outline-none"
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="p-4 rounded-2xl bg-white/10 border border-white/10 outline-none"
            />

            <button
              onClick={addTask}
              className="px-8 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 font-bold hover:scale-105 transition"
            >
              Add
            </button>

          </div>

        </div>

        {/* Tasks */}
        <div className="space-y-4">

          {tasks.map((task: any) => {

            const overdue =
              task.due_date &&
              new Date(task.due_date) < new Date() &&
              !task.completed;

            return (
              <div
                key={task.id}
                className="p-6 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-between"
              >

                <div className="flex items-center gap-4">

                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() =>
                      toggleComplete(task.id, task.completed)
                    }
                    className="w-5 h-5"
                  />

                  <div>

                    <h3
                      className={`text-xl font-semibold ${
                        task.completed
                          ? "line-through text-gray-500"
                          : ""
                      }`}
                    >
                      {task.title}
                    </h3>

                    <div className="flex gap-4 mt-2 text-sm">

                      <p className={priorityColor(task.priority)}>
                        {task.priority}
                      </p>

                      {task.due_date && (
                        <p
                          className={
                            overdue
                              ? "text-red-400"
                              : "text-gray-400"
                          }
                        >
                          Due: {task.due_date}
                        </p>
                      )}

                    </div>

                  </div>

                </div>

                <div className="flex gap-3">

                  <button
                    onClick={() => generateSubtasks(task.title)}
                    className="px-4 py-2 rounded-xl bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 transition"
                  >
                    AI Breakdown
                  </button>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="px-4 py-2 rounded-xl bg-red-500/20 text-red-400 hover:bg-red-500/30 transition"
                  >
                    Delete
                  </button>

                </div>

              </div>
            );
          })}

        </div>

      </div>

    </div>
  );
}