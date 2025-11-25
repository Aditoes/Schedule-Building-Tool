import React, { useState } from 'react';
import { Plus, X, ChevronDown, ChevronRight, User, Calendar, Award } from 'lucide-react';

const ScheduleBuilder = () => {
  const [events, setEvents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [expandedEvents, setExpandedEvents] = useState({});
  const [showEventForm, setShowEventForm] = useState(false);
  const [showTeacherForm, setShowTeacherForm] = useState(false);

  const [newEvent, setNewEvent] = useState({ title: '', date: '', time: '', location: '' });
  const [newTeacher, setNewTeacher] = useState({ name: '', subject: '', score: 0 });

  const addEvent = () => {
    if (!newEvent.title) return;
    setEvents([...events, { ...newEvent, id: Date.now(), subevents: [] }]);
    setNewEvent({ title: '', date: '', time: '', location: '' });
    setShowEventForm(false);
  };

  const addSubevent = (eventId) => {
    const subeventTitle = prompt('Subevent title:');
    const subeventTime = prompt('Subevent time:');
    if (!subeventTitle) return;

    setEvents(events.map(event => 
      event.id === eventId 
        ? { ...event, subevents: [...event.subevents, { 
            id: Date.now(), 
            title: subeventTitle, 
            time: subeventTime || '',
            assignedTeacher: null 
          }] }
        : event
    ));
  };

  const addTeacher = () => {
    if (!newTeacher.name) return;
    setTeachers([...teachers, { ...newTeacher, id: Date.now() }]);
    setNewTeacher({ name: '', subject: '', score: 0 });
    setShowTeacherForm(false);
  };

  const deleteEvent = (eventId) => {
    setEvents(events.filter(e => e.id !== eventId));
  };

  const deleteSubevent = (eventId, subeventId) => {
    setEvents(events.map(event => 
      event.id === eventId 
        ? { ...event, subevents: event.subevents.filter(se => se.id !== subeventId) }
        : event
    ));
  };

  const deleteTeacher = (teacherId) => {
    setTeachers(teachers.filter(t => t.id !== teacherId));
  };

  const toggleExpand = (eventId) => {
    setExpandedEvents(prev => ({ ...prev, [eventId]: !prev[eventId] }));
  };

  const assignTeacher = (eventId, subeventId, teacherId) => {
    setEvents(events.map(event => 
      event.id === eventId 
        ? { 
            ...event, 
            subevents: event.subevents.map(se => 
              se.id === subeventId ? { ...se, assignedTeacher: teacherId } : se
            )
          }
        : event
    ));
  };

  const updateTeacherScore = (teacherId, newScore) => {
    setTeachers(teachers.map(t => 
      t.id === teacherId ? { ...t, score: Math.max(0, Math.min(100, newScore)) } : t
    ));
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
      fontFamily: '"Playfair Display", Georgia, serif',
      padding: '60px 40px',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@300;400;500;600&display=swap');
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .card {
          animation: slideIn 0.4s ease-out;
        }
        
        .teacher-card {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .teacher-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(224, 187, 123, 0.2);
        }
        
        .event-card {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .event-card:hover {
          transform: translateX(4px);
        }
        
        .button {
          transition: all 0.2s ease;
        }
        
        .button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
        }
        
        .button:active {
          transform: translateY(0);
        }
        
        .subevent {
          animation: fadeIn 0.3s ease-out;
        }
        
        input, select {
          font-family: 'Inter', sans-serif;
        }
        
        .score-bar {
          transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
      `}</style>

      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '60px', textAlign: 'center', animation: 'slideIn 0.6s ease-out' }}>
          <h1 style={{
            fontSize: '4rem',
            fontWeight: '700',
            color: '#e0bb7b',
            marginBottom: '12px',
            letterSpacing: '-1px',
            textShadow: '2px 2px 20px rgba(224, 187, 123, 0.3)',
          }}>
            Schedule Builder
          </h1>
          <p style={{
            fontSize: '1.25rem',
            color: '#b8c5d6',
            fontFamily: 'Inter, sans-serif',
            fontWeight: '300',
            letterSpacing: '0.5px',
          }}>
            Manage events, subevents, and teacher assignments
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
          {/* Left Column - Events */}
          <div>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginBottom: '24px',
            }}>
              <h2 style={{
                fontSize: '2rem',
                color: '#e0bb7b',
                fontWeight: '600',
                fontFamily: 'Inter, sans-serif',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}>
                <Calendar size={28} />
                Events
              </h2>
              <button
                onClick={() => setShowEventForm(!showEventForm)}
                className="button"
                style={{
                  background: 'linear-gradient(135deg, #e0bb7b, #c9a55f)',
                  color: '#1a1a2e',
                  border: 'none',
                  padding: '12px 24px',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  fontSize: '0.95rem',
                  fontWeight: '600',
                  fontFamily: 'Inter, sans-serif',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <Plus size={18} />
                New Event
              </button>
            </div>

            {/* Event Form */}
            {showEventForm && (
              <div className="card" style={{
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)',
                borderRadius: '16px',
                padding: '24px',
                marginBottom: '24px',
                border: '1px solid rgba(224, 187, 123, 0.2)',
              }}>
                <h3 style={{ 
                  color: '#e0bb7b', 
                  marginBottom: '16px',
                  fontSize: '1.25rem',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: '600',
                }}>
                  Create New Event
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <input
                    type="text"
                    placeholder="Event title"
                    value={newEvent.title}
                    onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                    style={{
                      background: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(224, 187, 123, 0.2)',
                      borderRadius: '8px',
                      padding: '12px 16px',
                      color: '#e0bb7b',
                      fontSize: '0.95rem',
                    }}
                  />
                  <input
                    type="date"
                    value={newEvent.date}
                    onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                    style={{
                      background: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(224, 187, 123, 0.2)',
                      borderRadius: '8px',
                      padding: '12px 16px',
                      color: '#e0bb7b',
                      fontSize: '0.95rem',
                    }}
                  />
                  <input
                    type="time"
                    value={newEvent.time}
                    onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                    style={{
                      background: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(224, 187, 123, 0.2)',
                      borderRadius: '8px',
                      padding: '12px 16px',
                      color: '#e0bb7b',
                      fontSize: '0.95rem',
                    }}
                  />
                  <input
                    type="text"
                    placeholder="Location"
                    value={newEvent.location}
                    onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                    style={{
                      background: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(224, 187, 123, 0.2)',
                      borderRadius: '8px',
                      padding: '12px 16px',
                      color: '#e0bb7b',
                      fontSize: '0.95rem',
                    }}
                  />
                  <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                    <button
                      onClick={addEvent}
                      className="button"
                      style={{
                        flex: 1,
                        background: 'linear-gradient(135deg, #4ecca3, #3ba57e)',
                        color: '#1a1a2e',
                        border: 'none',
                        padding: '12px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '0.95rem',
                        fontWeight: '600',
                        fontFamily: 'Inter, sans-serif',
                      }}
                    >
                      Add Event
                    </button>
                    <button
                      onClick={() => setShowEventForm(false)}
                      className="button"
                      style={{
                        flex: 1,
                        background: 'rgba(255, 255, 255, 0.1)',
                        color: '#b8c5d6',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        padding: '12px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '0.95rem',
                        fontWeight: '600',
                        fontFamily: 'Inter, sans-serif',
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Events List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {events.map((event, index) => (
                <div
                  key={event.id}
                  className="event-card card"
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '16px',
                    padding: '24px',
                    border: '1px solid rgba(224, 187, 123, 0.2)',
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                        <button
                          onClick={() => toggleExpand(event.id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#e0bb7b',
                            cursor: 'pointer',
                            padding: '4px',
                            display: 'flex',
                            alignItems: 'center',
                          }}
                        >
                          {expandedEvents[event.id] ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                        </button>
                        <h3 style={{
                          color: '#e0bb7b',
                          fontSize: '1.5rem',
                          fontWeight: '600',
                          margin: 0,
                        }}>
                          {event.title}
                        </h3>
                      </div>
                      <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '16px',
                        marginLeft: '36px',
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '0.9rem',
                        color: '#b8c5d6',
                      }}>
                        {event.date && <span>📅 {event.date}</span>}
                        {event.time && <span>🕐 {event.time}</span>}
                        {event.location && <span>📍 {event.location}</span>}
                      </div>
                    </div>
                    <button
                      onClick={() => deleteEvent(event.id)}
                      style={{
                        background: 'rgba(255, 82, 82, 0.2)',
                        border: '1px solid rgba(255, 82, 82, 0.4)',
                        color: '#ff5252',
                        padding: '8px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      <X size={16} />
                    </button>
                  </div>

                  {/* Subevents */}
                  {expandedEvents[event.id] && (
                    <div style={{ marginTop: '20px', marginLeft: '36px' }}>
                      <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        marginBottom: '12px',
                      }}>
                        <h4 style={{
                          color: '#b8c5d6',
                          fontSize: '1rem',
                          fontFamily: 'Inter, sans-serif',
                          fontWeight: '600',
                          margin: 0,
                        }}>
                          Subevents
                        </h4>
                        <button
                          onClick={() => addSubevent(event.id)}
                          className="button"
                          style={{
                            background: 'rgba(224, 187, 123, 0.2)',
                            border: '1px solid rgba(224, 187, 123, 0.4)',
                            color: '#e0bb7b',
                            padding: '6px 12px',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '0.85rem',
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: '600',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                          }}
                        >
                          <Plus size={14} />
                          Add Subevent
                        </button>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {event.subevents.map((subevent) => {
                          const assignedTeacher = teachers.find(t => t.id === subevent.assignedTeacher);
                          return (
                            <div
                              key={subevent.id}
                              className="subevent"
                              style={{
                                background: 'rgba(255, 255, 255, 0.05)',
                                borderRadius: '12px',
                                padding: '16px',
                                border: '1px solid rgba(184, 197, 214, 0.2)',
                              }}
                            >
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div style={{ flex: 1 }}>
                                  <div style={{
                                    color: '#b8c5d6',
                                    fontSize: '1.1rem',
                                    fontWeight: '500',
                                    marginBottom: '8px',
                                    fontFamily: 'Inter, sans-serif',
                                  }}>
                                    {subevent.title}
                                  </div>
                                  {subevent.time && (
                                    <div style={{
                                      color: '#8899aa',
                                      fontSize: '0.85rem',
                                      marginBottom: '12px',
                                      fontFamily: 'Inter, sans-serif',
                                    }}>
                                      🕐 {subevent.time}
                                    </div>
                                  )}
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <label style={{
                                      color: '#8899aa',
                                      fontSize: '0.85rem',
                                      fontFamily: 'Inter, sans-serif',
                                    }}>
                                      Teacher:
                                    </label>
                                    <select
                                      value={subevent.assignedTeacher || ''}
                                      onChange={(e) => assignTeacher(event.id, subevent.id, e.target.value ? parseInt(e.target.value) : null)}
                                      style={{
                                        background: 'rgba(255, 255, 255, 0.08)',
                                        border: '1px solid rgba(184, 197, 214, 0.2)',
                                        borderRadius: '6px',
                                        padding: '6px 12px',
                                        color: '#b8c5d6',
                                        fontSize: '0.85rem',
                                        fontFamily: 'Inter, sans-serif',
                                        cursor: 'pointer',
                                      }}
                                    >
                                      <option value="">Unassigned</option>
                                      {teachers.map(teacher => (
                                        <option key={teacher.id} value={teacher.id}>
                                          {teacher.name} ({teacher.subject})
                                        </option>
                                      ))}
                                    </select>
                                  </div>
                                  {assignedTeacher && (
                                    <div style={{
                                      marginTop: '8px',
                                      padding: '8px 12px',
                                      background: 'rgba(78, 204, 163, 0.1)',
                                      borderRadius: '6px',
                                      display: 'inline-block',
                                      fontSize: '0.85rem',
                                      fontFamily: 'Inter, sans-serif',
                                      color: '#4ecca3',
                                    }}>
                                      Score: {assignedTeacher.score}/100
                                    </div>
                                  )}
                                </div>
                                <button
                                  onClick={() => deleteSubevent(event.id, subevent.id)}
                                  style={{
                                    background: 'none',
                                    border: 'none',
                                    color: '#ff5252',
                                    padding: '4px',
                                    cursor: 'pointer',
                                    opacity: 0.6,
                                  }}
                                >
                                  <X size={14} />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {events.length === 0 && (
                <div style={{
                  textAlign: 'center',
                  padding: '60px 20px',
                  color: '#8899aa',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '1.1rem',
                  animation: 'fadeIn 0.6s ease-out',
                }}>
                  No events yet. Create your first event to get started!
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Teachers */}
          <div>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginBottom: '24px',
            }}>
              <h2 style={{
                fontSize: '2rem',
                color: '#e0bb7b',
                fontWeight: '600',
                fontFamily: 'Inter, sans-serif',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}>
                <User size={28} />
                Teachers
              </h2>
              <button
                onClick={() => setShowTeacherForm(!showTeacherForm)}
                className="button"
                style={{
                  background: 'linear-gradient(135deg, #e0bb7b, #c9a55f)',
                  color: '#1a1a2e',
                  border: 'none',
                  padding: '12px 24px',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  fontSize: '0.95rem',
                  fontWeight: '600',
                  fontFamily: 'Inter, sans-serif',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <Plus size={18} />
                New Teacher
              </button>
            </div>

            {/* Teacher Form */}
            {showTeacherForm && (
              <div className="card" style={{
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)',
                borderRadius: '16px',
                padding: '24px',
                marginBottom: '24px',
                border: '1px solid rgba(224, 187, 123, 0.2)',
              }}>
                <h3 style={{ 
                  color: '#e0bb7b', 
                  marginBottom: '16px',
                  fontSize: '1.25rem',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: '600',
                }}>
                  Add New Teacher
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <input
                    type="text"
                    placeholder="Teacher name"
                    value={newTeacher.name}
                    onChange={(e) => setNewTeacher({ ...newTeacher, name: e.target.value })}
                    style={{
                      background: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(224, 187, 123, 0.2)',
                      borderRadius: '8px',
                      padding: '12px 16px',
                      color: '#e0bb7b',
                      fontSize: '0.95rem',
                    }}
                  />
                  <input
                    type="text"
                    placeholder="Subject"
                    value={newTeacher.subject}
                    onChange={(e) => setNewTeacher({ ...newTeacher, subject: e.target.value })}
                    style={{
                      background: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(224, 187, 123, 0.2)',
                      borderRadius: '8px',
                      padding: '12px 16px',
                      color: '#e0bb7b',
                      fontSize: '0.95rem',
                    }}
                  />
                  <div>
                    <label style={{
                      display: 'block',
                      color: '#b8c5d6',
                      fontSize: '0.9rem',
                      marginBottom: '8px',
                      fontFamily: 'Inter, sans-serif',
                    }}>
                      Initial Score: {newTeacher.score}
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={newTeacher.score}
                      onChange={(e) => setNewTeacher({ ...newTeacher, score: parseInt(e.target.value) })}
                      style={{
                        width: '100%',
                        accentColor: '#e0bb7b',
                      }}
                    />
                  </div>
                  <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                    <button
                      onClick={addTeacher}
                      className="button"
                      style={{
                        flex: 1,
                        background: 'linear-gradient(135deg, #4ecca3, #3ba57e)',
                        color: '#1a1a2e',
                        border: 'none',
                        padding: '12px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '0.95rem',
                        fontWeight: '600',
                        fontFamily: 'Inter, sans-serif',
                      }}
                    >
                      Add Teacher
                    </button>
                    <button
                      onClick={() => setShowTeacherForm(false)}
                      className="button"
                      style={{
                        flex: 1,
                        background: 'rgba(255, 255, 255, 0.1)',
                        color: '#b8c5d6',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        padding: '12px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '0.95rem',
                        fontWeight: '600',
                        fontFamily: 'Inter, sans-serif',
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Teachers List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {teachers.map((teacher, index) => (
                <div
                  key={teacher.id}
                  className="teacher-card card"
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '16px',
                    padding: '24px',
                    border: '1px solid rgba(224, 187, 123, 0.2)',
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ flex: 1 }}>
                      <h3 style={{
                        color: '#e0bb7b',
                        fontSize: '1.5rem',
                        fontWeight: '600',
                        margin: '0 0 8px 0',
                      }}>
                        {teacher.name}
                      </h3>
                      <div style={{
                        color: '#b8c5d6',
                        fontSize: '0.95rem',
                        marginBottom: '20px',
                        fontFamily: 'Inter, sans-serif',
                      }}>
                        {teacher.subject}
                      </div>
                      
                      {/* Score Display */}
                      <div style={{ marginBottom: '12px' }}>
                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: '8px',
                        }}>
                          <span style={{
                            color: '#b8c5d6',
                            fontSize: '0.85rem',
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: '500',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                          }}>
                            <Award size={14} />
                            Performance Score
                          </span>
                          <span style={{
                            color: '#4ecca3',
                            fontSize: '1.25rem',
                            fontWeight: '700',
                            fontFamily: 'Inter, sans-serif',
                          }}>
                            {teacher.score}
                          </span>
                        </div>
                        <div style={{
                          background: 'rgba(255, 255, 255, 0.1)',
                          borderRadius: '8px',
                          height: '8px',
                          overflow: 'hidden',
                        }}>
                          <div
                            className="score-bar"
                            style={{
                              width: `${teacher.score}%`,
                              height: '100%',
                              background: 'linear-gradient(90deg, #4ecca3, #6ee7b7)',
                              borderRadius: '8px',
                            }}
                          />
                        </div>
                      </div>
                      
                      {/* Score Adjustment */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={teacher.score}
                          onChange={(e) => updateTeacherScore(teacher.id, parseInt(e.target.value) || 0)}
                          style={{
                            background: 'rgba(255, 255, 255, 0.08)',
                            border: '1px solid rgba(184, 197, 214, 0.2)',
                            borderRadius: '8px',
                            padding: '8px 12px',
                            color: '#b8c5d6',
                            fontSize: '0.9rem',
                            width: '80px',
                            fontFamily: 'Inter, sans-serif',
                          }}
                        />
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={teacher.score}
                          onChange={(e) => updateTeacherScore(teacher.id, parseInt(e.target.value))}
                          style={{
                            flex: 1,
                            accentColor: '#4ecca3',
                          }}
                        />
                      </div>
                    </div>
                    
                    <button
                      onClick={() => deleteTeacher(teacher.id)}
                      style={{
                        background: 'rgba(255, 82, 82, 0.2)',
                        border: '1px solid rgba(255, 82, 82, 0.4)',
                        color: '#ff5252',
                        padding: '8px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>
              ))}

              {teachers.length === 0 && (
                <div style={{
                  textAlign: 'center',
                  padding: '60px 20px',
                  color: '#8899aa',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '1.1rem',
                  animation: 'fadeIn 0.6s ease-out',
                }}>
                  No teachers added yet. Add teachers to assign them to subevents!
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleBuilder;