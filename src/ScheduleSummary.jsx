import React from 'react'

function ScheduleSummary({ selectedCourses }) {
  const totalCredits = selectedCourses.reduce(
    (total, course) => total + course.credits,
    0
  );

  return (
    <section>
      <h2>Schedule Summary</h2>
      {selectedCourses.length === 0 ? (
        <p>No courses selected.</p>
      ) : (
        <ul>
          {selectedCourses.map((course) => (
            <li key={course.id}>
              <span>
                <strong>{course.code}</strong> — {course.title} ({course.credits} cr)
              </span>
            </li>
          ))}
        </ul>
      )}
      <p>Total Courses: {selectedCourses.length}</p>
      <p>Total Credits: {totalCredits}</p>
    </section>
  );
}

export default ScheduleSummary