import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import useTasks from "../hooks/useTasks";

const Dashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  // ── Task hook ──────────────────────────────────────────
  const {
    tasks,
    loading,
    error,
    addTask,
    editTask,
    removeTask,
    toggleComplete,
  } = useTasks();

  // ── Filter / search / sort state ──────────────────────
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm,   setSearchTerm]   = useState("");
  const [sortBy,       setSortBy]       = useState("newest");

  // ── Add task form state ────────────────────────────────
  const [newTask, setNewTask] = useState({
    title:       "",
    description: "",
    priority:    "medium",
    due_date:    "",
  });

  // ── Edit modal state ───────────────────────────────────
  const [showEditModal,   setShowEditModal]   = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedTask,    setSelectedTask]    = useState(null);
  const [editTaskData,    setEditTaskData]    = useState({
    title:       "",
    description: "",
    status:      "",
    priority:    "",
    due_date:    "",
  });

  // ── Toast state ────────────────────────────────────────
  const [toast, setToast] = useState({
    show:    false,
    message: "",
    type:    "",
  });

  // ── Show toast ─────────────────────────────────────────
  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: "", type: "" });
    }, 3000);
  };

  // ── Handle add task ────────────────────────────────────
  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) {
      showToast("Task title is required", "error");
      return;
    }
    const result = await addTask(newTask);
    if (result.success) {
      setNewTask({ title: "", description: "", priority: "medium", due_date: "" });
      showToast("Task created successfully", "success");
    } else {
      showToast(result.message, "error");
    }
  };

  // ── Handle complete toggle ─────────────────────────────
  const handleComplete = async (task) => {
    const result = await toggleComplete(task);
    if (result.success) {
      showToast(
        task.status === "completed"
          ? "Task marked as pending"
          : "Task marked as complete",
        "success"
      );
    } else {
      showToast("Failed to update task", "error");
    }
  };

  // ── Open edit modal ────────────────────────────────────
  const handleEditOpen = (task) => {
    setSelectedTask(task);
    setEditTaskData({
      title:       task.title,
      description: task.description,
      status:      task.status,
      priority:    task.priority,
      due_date:    task.due_date
        ? new Date(task.due_date).toISOString().split("T")[0]
        : "",
    });
    setShowEditModal(true);
  };

  // ── Handle save edit ───────────────────────────────────
  const handleEditSave = async () => {
    if (!editTaskData.title.trim()) {
      showToast("Title is required", "error");
      return;
    }
    const result = await editTask(selectedTask._id, editTaskData);
    if (result.success) {
      setShowEditModal(false);
      showToast("Task updated successfully", "success");
    } else {
      showToast(result.message, "error");
    }
  };

  // ── Open delete modal ──────────────────────────────────
  const handleDeleteOpen = (task) => {
    setSelectedTask(task);
    setShowDeleteModal(true);
  };

  // ── Handle confirm delete ──────────────────────────────
  const handleDeleteConfirm = async () => {
    const result = await removeTask(selectedTask._id);
    if (result.success) {
      setShowDeleteModal(false);
      showToast("Task deleted successfully", "success");
    } else {
      showToast(result.message, "error");
    }
  };

  // ── Handle logout ──────────────────────────────────────
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // ── Filter + search + sort ─────────────────────────────
  const filteredTasks = tasks
    .filter((task) => {
      if (activeFilter === "all")         return true;
      if (activeFilter === "pending")     return task.status === "pending";
      if (activeFilter === "in-progress") return task.status === "in-progress";
      if (activeFilter === "completed")   return task.status === "completed";
      if (activeFilter === "high")        return task.priority === "high";
      return true;
    })
    .filter((task) =>
      task.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "newest")   return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortBy === "oldest")   return new Date(a.createdAt) - new Date(b.createdAt);
      if (sortBy === "priority") {
        const order = { high: 0, medium: 1, low: 2 };
        return order[a.priority] - order[b.priority];
      }
      if (sortBy === "due_date") return new Date(a.due_date) - new Date(b.due_date);
      return 0;
    });

  // ── Task counts ────────────────────────────────────────
  const counts = {
    all:        tasks.length,
    pending:    tasks.filter((t) => t.status === "pending").length,
    inProgress: tasks.filter((t) => t.status === "in-progress").length,
    completed:  tasks.filter((t) => t.status === "completed").length,
    high:       tasks.filter((t) => t.priority === "high").length,
  };

  // ── Check overdue ──────────────────────────────────────
  const isOverdue = (due_date, status) => {
    if (!due_date || status === "completed") return false;
    return new Date(due_date) < new Date();
  };

  // ── Format date ────────────────────────────────────────
  const formatDate = (date) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day:   "numeric",
    });
  };

  // ── Render ─────────────────────────────────────────────
  return (
    <div style={styles.shell}>

      {/* ── Toast ───────────────────────────────────────── */}
      {toast.show && (
        <div style={{
          ...styles.toast,
          background:
            toast.type === "success" ? "#F0FDF4" :
            toast.type === "error"   ? "#FEF2F2" : "#FEFCE8",
          borderColor:
            toast.type === "success" ? "#BBF7D0" :
            toast.type === "error"   ? "#FECACA" : "#FDE68A",
        }}>
          <span style={{
            color:
              toast.type === "success" ? "#166534" :
              toast.type === "error"   ? "#991B1B" : "#854D0E",
            fontSize: "13px",
          }}>
            {toast.message}
          </span>
          <button
            onClick={() => setToast({ show: false })}
            style={styles.toastClose}
          >
            ×
          </button>
        </div>
      )}

      {/* ── Navbar ──────────────────────────────────────── */}
      <div style={styles.navbar}>
        <span style={styles.logo}>Taskly</span>
        <div style={styles.navRight}>
          <div style={styles.avatar}>JS</div>
          <button onClick={handleLogout} style={styles.logoutBtn}>
            Logout
          </button>
        </div>
      </div>

      {/* ── Body ────────────────────────────────────────── */}
      <div style={styles.body}>

        {/* ── Sidebar ───────────────────────────────────── */}
        <div style={styles.sidebar}>
          <p style={styles.sideHeading}>VIEWS</p>
          {[
            { label: "All tasks",   key: "all",         count: counts.all },
            { label: "Pending",     key: "pending",     count: counts.pending },
            { label: "In progress", key: "in-progress", count: counts.inProgress },
            { label: "Completed",   key: "completed",   count: counts.completed },
          ].map((item) => (
            <div
              key={item.key}
              onClick={() => setActiveFilter(item.key)}
              style={{
                ...styles.sideItem,
                ...(activeFilter === item.key ? styles.sideItemActive : {}),
              }}
            >
              <span>{item.label}</span>
              <span style={{
                ...styles.sideCount,
                ...(activeFilter === item.key ? styles.sideCountActive : {}),
              }}>
                {item.count}
              </span>
            </div>
          ))}

          <div style={styles.sideDivider} />
          <p style={styles.sideHeading}>PRIORITY</p>
          <div
            onClick={() => setActiveFilter("high")}
            style={{
              ...styles.sideItem,
              ...(activeFilter === "high" ? styles.sideItemActive : {}),
            }}
          >
            <span>High priority</span>
            <span style={{
              ...styles.sideCount,
              ...(activeFilter === "high" ? styles.sideCountActive : {}),
            }}>
              {counts.high}
            </span>
          </div>
        </div>

        {/* ── Main content ──────────────────────────────── */}
        <div style={styles.main}>

          {/* ── Add task ──────────────────────────────── */}
          <div style={styles.addCard}>
            <form onSubmit={handleAddTask}>
              <div style={{ marginBottom: "10px" }}>
                <input
                  style={styles.taskInput}
                  type="text"
                  placeholder="Add a new task..."
                  value={newTask.title}
                  onChange={(e) =>
                    setNewTask({ ...newTask, title: e.target.value })
                  }
                />
              </div>
              <div style={styles.addMeta}>
                <input
                  style={{ ...styles.taskInput, fontSize: "13px" }}
                  type="text"
                  placeholder="Description (optional)"
                  value={newTask.description}
                  onChange={(e) =>
                    setNewTask({ ...newTask, description: e.target.value })
                  }
                />
                <select
                  style={styles.metaSelect}
                  value={newTask.priority}
                  onChange={(e) =>
                    setNewTask({ ...newTask, priority: e.target.value })
                  }
                >
                  <option value="low">Priority: Low</option>
                  <option value="medium">Priority: Medium</option>
                  <option value="high">Priority: High</option>
                </select>
                <input
                  style={styles.metaSelect}
                  type="date"
                  value={newTask.due_date}
                  onChange={(e) =>
                    setNewTask({ ...newTask, due_date: e.target.value })
                  }
                />
                <button type="submit" style={styles.addBtn}>
                  + Add task
                </button>
              </div>
            </form>
          </div>

          {/* ── Filter bar ────────────────────────────── */}
          <div style={styles.filterBar}>
            <div style={{ flex: 1, minWidth: "150px" }}>
              <input
                style={styles.searchInput}
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div style={styles.filterTabs}>
              {[
                { label: "All",         key: "all",         count: counts.all },
                { label: "Pending",     key: "pending",     count: counts.pending },
                { label: "In progress", key: "in-progress", count: counts.inProgress },
                { label: "Done",        key: "completed",   count: counts.completed },
              ].map((tab) => (
                <div
                  key={tab.key}
                  onClick={() => setActiveFilter(tab.key)}
                  style={{
                    ...styles.ftab,
                    ...(activeFilter === tab.key ? styles.ftabActive : {}),
                  }}
                >
                  {tab.label}
                  <span style={{
                    ...styles.ftabCount,
                    ...(activeFilter === tab.key ? styles.ftabCountActive : {}),
                  }}>
                    {tab.count}
                  </span>
                </div>
              ))}
            </div>
            <select
              style={styles.sortSelect}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="priority">Priority</option>
              <option value="due_date">Due date</option>
            </select>
          </div>

          {/* ── Task list ─────────────────────────────── */}
          <div style={styles.taskList}>

            {/* Loading */}
            {loading && (
              <div style={styles.centerMsg}>
                <p style={{ color: "#6C63FF" }}>Loading tasks...</p>
              </div>
            )}

            {/* Error */}
            {error && !loading && (
              <div style={styles.centerMsg}>
                <p style={{ color: "#DC2626", marginBottom: "10px" }}>
                  {error}
                </p>
              </div>
            )}

            {/* Empty state */}
            {!loading && !error && filteredTasks.length === 0 && (
              <div style={styles.emptyState}>
                <p style={styles.emptyTitle}>No tasks found</p>
                <p style={styles.emptyDesc}>
                  {activeFilter === "all"
                    ? "Add your first task above"
                    : activeFilter === "completed"
                    ? "No completed tasks yet"
                    : "You are all caught up!"}
                </p>
              </div>
            )}

            {/* Task cards */}
            {!loading && !error &&
              filteredTasks.map((task) => (
                <div
                  key={task._id}
                  style={{
                    ...styles.taskCard,
                    opacity: task.status === "completed" ? 0.6 : 1,
                  }}
                >
                  {/* Checkbox */}
                  <div
                    onClick={() => handleComplete(task)}
                    style={{
                      ...styles.checkbox,
                      background:
                        task.status === "completed" ? "#22C55E" : "transparent",
                      borderColor:
                        task.status === "completed" ? "#22C55E" : "#ccc",
                    }}
                  >
                    {task.status === "completed" && (
                      <span style={{ color: "white", fontSize: "11px" }}>
                        ✓
                      </span>
                    )}
                  </div>

                  {/* Task body */}
                  <div style={styles.taskBody}>
                    <p style={{
                      ...styles.taskTitle,
                      textDecoration:
                        task.status === "completed" ? "line-through" : "none",
                      color:
                        task.status === "completed" ? "#aaa" : "#1a1a1a",
                    }}>
                      {task.title}
                    </p>

                    {task.description && (
                      <p style={styles.taskDesc}>{task.description}</p>
                    )}

                    <div style={styles.taskMeta}>
                      {/* Priority badge */}
                      <span style={{
                        ...styles.badge,
                        ...(task.priority === "high"   ? styles.badgeHigh
                          : task.priority === "medium" ? styles.badgeMed
                          : styles.badgeLow),
                      }}>
                        {task.priority}
                      </span>

                      {/* Status badge */}
                      <span style={{
                        ...styles.badge,
                        ...(task.status === "completed"   ? styles.badgeDone
                          : task.status === "in-progress" ? styles.badgeInProg
                          : styles.badgePending),
                      }}>
                        {task.status}
                      </span>

                      {/* Due date */}
                      {task.due_date && (
                        <span style={{
                          ...styles.dueDate,
                          color: isOverdue(task.due_date, task.status)
                            ? "#DC2626"
                            : "#888",
                        }}>
                          {formatDate(task.due_date)}
                          {isOverdue(task.due_date, task.status) && " · overdue"}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div style={styles.taskActions}>
                    <button
                      onClick={() => handleEditOpen(task)}
                      style={styles.iconBtn}
                      title="Edit task"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDeleteOpen(task)}
                      style={{ ...styles.iconBtn, ...styles.iconBtnDel }}
                      title="Delete task"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* ── Edit Modal ────────────────────────────────────── */}
      {showEditModal && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <div style={styles.modalHeader}>
              <h3 style={styles.modalTitle}>Edit task</h3>
              <button
                onClick={() => setShowEditModal(false)}
                style={styles.closeBtn}
              >
                ×
              </button>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Title</label>
              <input
                style={styles.input}
                type="text"
                value={editTaskData.title}
                onChange={(e) =>
                  setEditTaskData({ ...editTaskData, title: e.target.value })
                }
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Description</label>
              <textarea
                style={{ ...styles.input, resize: "none" }}
                rows={3}
                value={editTaskData.description}
                onChange={(e) =>
                  setEditTaskData({ ...editTaskData, description: e.target.value })
                }
              />
            </div>

            <div style={styles.formRow}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Status</label>
                <select
                  style={styles.input}
                  value={editTaskData.status}
                  onChange={(e) =>
                    setEditTaskData({ ...editTaskData, status: e.target.value })
                  }
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Priority</label>
                <select
                  style={styles.input}
                  value={editTaskData.priority}
                  onChange={(e) =>
                    setEditTaskData({ ...editTaskData, priority: e.target.value })
                  }
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Due date</label>
              <input
                style={styles.input}
                type="date"
                value={editTaskData.due_date}
                onChange={(e) =>
                  setEditTaskData({ ...editTaskData, due_date: e.target.value })
                }
              />
            </div>

            <div style={styles.modalFooter}>
              <button
                onClick={() => setShowEditModal(false)}
                style={styles.btnSecondary}
              >
                Cancel
              </button>
              <button onClick={handleEditSave} style={styles.btnPrimary}>
                Save changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Delete Modal ──────────────────────────────────── */}
      {showDeleteModal && (
        <div style={styles.overlay}>
          <div style={{ ...styles.modal, maxWidth: "340px", textAlign: "center" }}>
            <div style={{ fontSize: "32px", marginBottom: "12px" }}>⚠️</div>
            <h3 style={{ marginBottom: "8px" }}>Delete this task?</h3>
            <p style={{ fontSize: "13px", color: "#666", marginBottom: "20px" }}>
              This action cannot be undone.
            </p>
            <div style={styles.modalFooter}>
              <button
                onClick={() => setShowDeleteModal(false)}
                style={styles.btnSecondary}
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirm}
                style={styles.btnDanger}
              >
                Delete task
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

// ── Styles ──────────────────────────────────────────────────
const styles = {
  shell:          { minHeight: "100vh", background: "#f5f5f5", fontFamily: "sans-serif" },
  navbar:         { height: "56px", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 20px", background: "#fff", borderBottom: "0.5px solid #e0e0e0" },
  logo:           { fontSize: "16px", fontWeight: "600", color: "#6C63FF" },
  navRight:       { display: "flex", alignItems: "center", gap: "12px" },
  avatar:         { width: "32px", height: "32px", borderRadius: "50%", background: "#EEEDFE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "600", color: "#534AB7" },
  logoutBtn:      { fontSize: "13px", color: "#666", background: "none", border: "0.5px solid #ddd", padding: "5px 12px", borderRadius: "6px", cursor: "pointer" },
  body:           { display: "grid", gridTemplateColumns: "180px 1fr", minHeight: "calc(100vh - 56px)" },
  sidebar:        { background: "#fff", borderRight: "0.5px solid #e0e0e0", padding: "16px 12px" },
  sideHeading:    { fontSize: "11px", fontWeight: "600", color: "#aaa", marginBottom: "8px", paddingLeft: "8px", letterSpacing: "0.06em" },
  sideItem:       { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 8px", borderRadius: "7px", fontSize: "13px", color: "#666", cursor: "pointer", marginBottom: "2px" },
  sideItemActive: { background: "#EEEDFE", color: "#534AB7", fontWeight: "600" },
  sideCount:      { fontSize: "11px", padding: "1px 7px", borderRadius: "99px", background: "#f0f0f0", color: "#aaa" },
  sideCountActive:{ background: "rgba(108,99,255,.15)", color: "#534AB7" },
  sideDivider:    { borderTop: "0.5px solid #eee", margin: "12px 0" },
  main:           { padding: "20px", display: "flex", flexDirection: "column", gap: "16px" },
  addCard:        { background: "#fff", borderRadius: "10px", padding: "16px", border: "0.5px solid #e0e0e0" },
  addMeta:        { display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" },
  taskInput:      { flex: 1, padding: "9px 12px", borderRadius: "7px", border: "0.5px solid #ccc", fontSize: "14px", outline: "none", width: "100%" },
  metaSelect:     { padding: "7px 10px", borderRadius: "6px", border: "0.5px solid #ddd", background: "#f8f8f8", fontSize: "13px", cursor: "pointer", flex: 1 },
  addBtn:         { padding: "9px 18px", borderRadius: "7px", background: "#6C63FF", color: "#fff", border: "none", fontSize: "13px", fontWeight: "600", cursor: "pointer", whiteSpace: "nowrap" },
  filterBar:      { background: "#fff", borderRadius: "10px", padding: "12px 16px", border: "0.5px solid #e0e0e0", display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" },
  searchInput:    { width: "100%", padding: "7px 12px", borderRadius: "6px", border: "0.5px solid #ddd", background: "#f8f8f8", fontSize: "13px", outline: "none" },
  filterTabs:     { display: "flex", gap: "4px", flexWrap: "wrap" },
  ftab:           { padding: "6px 12px", borderRadius: "6px", fontSize: "13px", border: "0.5px solid #ddd", background: "#f8f8f8", cursor: "pointer", color: "#666", display: "flex", alignItems: "center", gap: "5px" },
  ftabActive:     { background: "#EEEDFE", color: "#534AB7", borderColor: "#AFA9EC", fontWeight: "600" },
  ftabCount:      { fontSize: "11px", background: "#e8e8e8", padding: "1px 6px", borderRadius: "99px" },
  ftabCountActive:{ background: "rgba(108,99,255,.15)", color: "#534AB7" },
  sortSelect:     { padding: "6px 10px", borderRadius: "6px", border: "0.5px solid #ddd", background: "#f8f8f8", fontSize: "13px", cursor: "pointer" },
  taskList:       { display: "flex", flexDirection: "column", gap: "8px" },
  taskCard:       { background: "#fff", borderRadius: "10px", padding: "14px 16px", border: "0.5px solid #e0e0e0", display: "flex", alignItems: "flex-start", gap: "12px" },
  checkbox:       { width: "18px", height: "18px", borderRadius: "5px", border: "1.5px solid #ccc", flexShrink: 0, marginTop: "2px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" },
  taskBody:       { flex: 1, minWidth: 0 },
  taskTitle:      { fontSize: "14px", fontWeight: "500", marginBottom: "3px" },
  taskDesc:       { fontSize: "12px", color: "#888", marginBottom: "6px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  taskMeta:       { display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" },
  badge:          { fontSize: "11px", padding: "2px 8px", borderRadius: "99px", fontWeight: "500" },
  badgeHigh:      { background: "#FEF2F2", color: "#991B1B" },
  badgeMed:       { background: "#FEFCE8", color: "#854D0E" },
  badgeLow:       { background: "#F0FDF4", color: "#166534" },
  badgePending:   { background: "#F1F5F9", color: "#475569" },
  badgeInProg:    { background: "#EFF6FF", color: "#1D4ED8" },
  badgeDone:      { background: "#F0FDF4", color: "#166534" },
  dueDate:        { fontSize: "11px", display: "flex", alignItems: "center", gap: "3px" },
  taskActions:    { display: "flex", gap: "4px", flexShrink: 0 },
  iconBtn:        { width: "30px", height: "30px", borderRadius: "6px", border: "0.5px solid #ddd", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" },
  iconBtnDel:     { borderColor: "#FECACA" },
  centerMsg:      { textAlign: "center", padding: "40px", background: "#fff", borderRadius: "10px" },
  emptyState:     { background: "#fff", borderRadius: "10px", padding: "48px 24px", textAlign: "center", border: "0.5px solid #e0e0e0" },
  emptyTitle:     { fontSize: "16px", fontWeight: "500", marginBottom: "6px" },
  emptyDesc:      { fontSize: "13px", color: "#888" },
  overlay:        { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 },
  modal:          { background: "#fff", borderRadius: "12px", padding: "24px", width: "100%", maxWidth: "420px", margin: "0 16px" },
  modalHeader:    { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" },
  modalTitle:     { fontSize: "17px", fontWeight: "500" },
  closeBtn:       { background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: "#888" },
  formGroup:      { marginBottom: "12px" },
  formRow:        { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" },
  label:          { fontSize: "12px", color: "#555", fontWeight: "500", display: "block", marginBottom: "4px" },
  input:          { width: "100%", padding: "9px 12px", borderRadius: "7px", border: "0.5px solid #ccc", fontSize: "14px", outline: "none" },
  modalFooter:    { display: "flex", gap: "8px", justifyContent: "flex-end", marginTop: "20px" },
  btnSecondary:   { padding: "8px 16px", borderRadius: "7px", border: "0.5px solid #ccc", background: "transparent", fontSize: "13px", cursor: "pointer" },
  btnPrimary:     { padding: "8px 16px", borderRadius: "7px", border: "none", background: "#6C63FF", color: "#fff", fontSize: "13px", cursor: "pointer", fontWeight: "500" },
  btnDanger:      { padding: "8px 16px", borderRadius: "7px", border: "none", background: "#DC2626", color: "#fff", fontSize: "13px", cursor: "pointer", fontWeight: "500" },
  toast:          { position: "fixed", top: "20px", right: "20px", padding: "12px 16px", borderRadius: "9px", border: "0.5px solid", display: "flex", alignItems: "center", gap: "10px", zIndex: 2000, fontSize: "13px", minWidth: "260px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" },
  toastClose:     { background: "none", border: "none", fontSize: "18px", cursor: "pointer", color: "#888", marginLeft: "auto" },
};

export default Dashboard;