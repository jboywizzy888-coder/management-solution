"use client";

import { useState } from "react";
import Link from "next/link";
import { useTasks } from "./TaskProvider";

function Icon({ name }) {
  const shared = { width: 19, height: 19, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  const paths = {
    overview: <><path d="m3.5 10 8.5-7 8.5 7" /><path d="M5.5 9v11h13V9M9.5 20v-6h5v6" /></>,
    tasks: <><rect x="4" y="4" width="16" height="16" rx="2.5" /><path d="M8 9h8M8 13h8M8 17h5" /></>,
    completed: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16 9" /></>,
    active: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1a1.7 1.7 0 1 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 1 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 1 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 1 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 1 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V4a1.7 1.7 0 1 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 1 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 1 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2.9Z" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    trash: <><path d="M4 7h16M10 11v6M14 11v6M5.5 7l1 13h11l1-13M9 7V4h6v3" /></>,
  };
  return <svg {...shared}>{paths[name]}</svg>;
}

const navigation = [
  { label: "Dashboard", href: "/", icon: "overview", section: "dashboard" },
  { label: "My Tasks", href: "/tasks", icon: "tasks", section: "tasks" },
  { label: "Completed", href: "/completed", icon: "completed", section: "completed" },
  { label: "Settings", href: "/settings", icon: "settings", section: "settings", mobileOnly: true },
];

const pageDetails = {
  dashboard: { title: "Dashboard", subtitle: "Welcome back, Admin. Here’s your task overview.", heading: "Your workspace", description: "A clear view of what needs your attention today." },
  tasks: { title: "My Tasks", subtitle: "Your active work, all in one place.", heading: "Tasks to do", description: "Keep moving through your current tasks." },
  completed: { title: "Completed Tasks", subtitle: "A record of the work you’ve finished.", heading: "Completed tasks", description: "Everything you’ve marked as complete." },
  settings: { title: "Settings", subtitle: "Manage your profile and task preferences.", heading: "Your preferences", description: "Settings for your Management solution workspace." },
};

export default function TaskDashboard({ section = "dashboard" }) {
  const { tasks, setTasks } = useTasks();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const activeCount = tasks.filter((task) => !task.completed).length;
  const completedCount = tasks.length - activeCount;
  const details = pageDetails[section] || pageDetails.dashboard;
  const pageTasks = section === "tasks"
    ? tasks.filter((task) => !task.completed)
    : section === "completed"
      ? tasks.filter((task) => task.completed)
      : tasks;

  function openTaskForm() {
    setIsFormOpen(true);
  }

  function addTask(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    setTasks((current) => [{ id: Date.now(), title: cleanTitle, description: description.trim(), completed: false }, ...current]);
    setTitle("");
    setDescription("");
    setIsFormOpen(false);
  }

  function cancelTaskForm() {
    setIsFormOpen(false);
    setTitle("");
    setDescription("");
  }

  function toggleTask(taskId) {
    setTasks((current) => current.map((task) => task.id === taskId ? { ...task, completed: !task.completed } : task));
  }

  function deleteTask(taskId) {
    setTasks((current) => current.filter((task) => task.id !== taskId));
  }

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Main navigation">
        <Link className="brand" href="/" aria-label=" Management solution dashboard">
          <span className="brand-mark" aria-hidden="true"><Icon name="plus" /></span>
          <span className="brand-name"> Management solution</span>
        </Link>

        <div className="nav-group-label">Workspace</div>
        <nav className="main-nav" aria-label="Workspace pages">
          {navigation.map((item) => (
            <Link className={`nav-link${section === item.section ? " is-current" : ""}${item.mobileOnly ? " mobile-only-nav" : ""}`} href={item.href} aria-current={section === item.section ? "page" : undefined} key={item.section}>
              <Icon name={item.icon} /><span>{item.label}</span>
              {item.section === "tasks" && <span className="nav-count">{activeCount}</span>}
            </Link>
          ))}
        </nav>

        <div className="sidebar-divider" />
        <div className="nav-group-label">Preferences</div>
        <Link className={`nav-link settings-link${section === "settings" ? " is-current" : ""}`} href="/settings" aria-current={section === "settings" ? "page" : undefined}><Icon name="settings" /><span>Settings</span></Link>

        <div className="sidebar-spacer" />
        <div className="profile-card"><div className="avatar" aria-hidden="true">MS</div><div className="profile-copy"><span className="profile-name">Admin</span><span className="profile-role">BrightEdge team</span></div><span className="profile-menu" aria-hidden="true">···</span></div>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <div className="breadcrumb"><span>Workspace</span><span className="breadcrumb-slash">/</span><strong>{details.title}</strong></div>
          <div className="topbar-actions"><button className="icon-button search-button" type="button" aria-label="Search tasks"><Icon name="search" /></button><span className="topbar-divider" /><div className="topbar-profile"><span className="avatar avatar-small" aria-hidden="true">MS</span><span className="topbar-name">Adim</span></div></div>
        </header>

        <main className="main-content">
          <section className="page-intro" aria-labelledby="page-title">
            <div><p className="eyebrow">BrightEdge workspace</p><h1 id="page-title">{details.title}</h1><p className="page-subtitle">{details.subtitle}</p></div>
            {(section === "dashboard" || section === "tasks") && <button className="primary-button" type="button" onClick={openTaskForm}><Icon name="plus" /><span>Add a task</span></button>}
          </section>

          {section === "dashboard" && (
            <section className="overview-stats" aria-label="Task summary">
              <article className="stat-card"><span className="stat-icon stat-icon-total"><Icon name="tasks" /></span><div className="stat-copy"><span className="stat-label">Total tasks</span><div className="stat-value-row"><strong>{tasks.length}</strong><span>in your list</span></div></div><span className="stat-accent accent-total" aria-hidden="true"><i /><i /><i /></span></article>
              <article className="stat-card"><span className="stat-icon stat-icon-active"><Icon name="active" /></span><div className="stat-copy"><span className="stat-label">To do</span><div className="stat-value-row"><strong>{activeCount}</strong><span>ready to work on</span></div></div><span className="stat-accent accent-active" aria-hidden="true"><i /><i /><i /></span></article>
              <article className="stat-card"><span className="stat-icon stat-icon-completed"><Icon name="completed" /></span><div className="stat-copy"><span className="stat-label">Completed</span><div className="stat-value-row"><strong>{completedCount}</strong><span>nice progress</span></div></div><span className="stat-accent accent-completed" aria-hidden="true"><i /><i /><i /></span></article>
            </section>
          )}

          {section === "settings" ? (
            <section className="settings-panel" aria-labelledby="settings-title">
              <div className="settings-heading"><h2 id="settings-title">{details.heading}</h2><p>{details.description}</p></div>
              <div className="settings-row"><span className="settings-avatar">MS</span><div className="settings-copy"><strong>Profile</strong><span>Adim · BrightEdge team</span></div><span className="settings-value">Workspace member</span></div>
              <div className="settings-row"><span className="settings-icon"><Icon name="tasks" /></span><div className="settings-copy"><strong>Task storage</strong><span>Your tasks are saved locally in this browser.</span></div><span className="settings-value settings-saved">On this device</span></div>
              <div className="settings-row"><span className="settings-icon"><Icon name="active" /></span><div className="settings-copy"><strong>Task summary</strong><span>{tasks.length} total · {activeCount} to do · {completedCount} completed</span></div><span className="settings-value">Up to date</span></div>
              <div className="settings-note"><strong>About local storage</strong><p>Your task list is private to this browser profile. It remains here when you refresh this page, but it does not sync to another device.</p></div>
            </section>
          ) : (
            <section className="task-panel" aria-labelledby="task-list-title">
              <div className="task-panel-heading">
                <div><h2 id="task-list-title">{section === "dashboard" ? "Recent tasks" : details.heading}</h2><p>{details.description}</p></div>
                {section === "dashboard" && <Link className="panel-link" href="/tasks">View my tasks <span aria-hidden="true">→</span></Link>}
                {section === "completed" && <span className="completed-total">{completedCount} completed</span>}
              </div>

              {isFormOpen && (section === "dashboard" || section === "tasks") && (
                <form className="task-form" onSubmit={addTask}>
                  <label className="form-field form-title-field"><span>Task title</span><input autoFocus maxLength={120} onChange={(event) => setTitle(event.target.value)} placeholder="What needs to get done?" required value={title} /></label>
                  <label className="form-field form-description-field"><span>Description <small>Optional</small></span><input maxLength={300} onChange={(event) => setDescription(event.target.value)} placeholder="Add a few details" value={description} /></label>
                  <div className="form-actions"><button className="secondary-button" type="button" onClick={cancelTaskForm}>Cancel</button><button className="primary-button form-submit" type="submit"><Icon name="plus" /><span>Add task</span></button></div>
                </form>
              )}

              <div className="task-list">
                {pageTasks.map((task) => (
                  <article className={`task-row${task.completed ? " is-completed" : ""}`} key={task.id}>
                    <button className={`task-check${task.completed ? " is-checked" : ""}`} type="button" onClick={() => toggleTask(task.id)} aria-label={`${task.completed ? "Move to My Tasks" : "Mark as completed"}: ${task.title}`} aria-pressed={task.completed}>{task.completed && <Icon name="completed" />}</button>
                    <div className="task-copy"><h3>{task.title}</h3>{task.description && <p>{task.description}</p>}</div>
                    <span className={`task-status ${task.completed ? "status-completed" : "status-active"}`}>{task.completed ? "Completed" : "To do"}</span>
                    <button className="task-delete" type="button" aria-label={`Delete ${task.title}`} onClick={() => deleteTask(task.id)}><Icon name="trash" /></button>
                  </article>
                ))}
                {pageTasks.length === 0 && (
                  <div className="empty-tasks"><span className="empty-icon"><Icon name={section === "completed" ? "completed" : "tasks"} /></span><h3>{section === "completed" ? "No completed tasks yet" : "You’re all caught up"}</h3><p>{section === "completed" ? "Tasks you complete will appear here." : "Add a task to get your list started."}</p>{section === "tasks" && <button className="text-button" type="button" onClick={openTaskForm}>Create your first task</button>}</div>
                )}
              </div>
              {section === "completed" && <div className="panel-bottom-link"><Link href="/tasks">Go to My Tasks <span aria-hidden="true">→</span></Link></div>}
            </section>
          )}

          <footer className="page-footer"><span> Management solution</span><span className="footer-dot" /></footer>
        </main>
      </div>
    </div>
  );
}

