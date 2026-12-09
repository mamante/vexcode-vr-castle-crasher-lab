/* Use the same session key and shared dialog as the activity pages. */
(() => {
  const key = 'castle-teacher-v101';
  const $ = id => document.getElementById(id);
  let teacher = false;
  function refresh() {
    try { teacher = sessionStorage.getItem(key) === 'yes'; } catch (_) {}
    $('teacherBanner').hidden = !teacher;
    $('teacher').textContent = teacher ? 'Return to Student Mode' : 'Teacher Access';
    $('teacherState').textContent = teacher ? 'Teacher Mode active' : 'Student Mode';
  }
  function setTeacher(value) {
    teacher = value;
    try { sessionStorage.setItem(key, value ? 'yes' : 'no'); } catch (_) {}
    refresh();
    if (value) window.scrollTo({top:0, behavior:'instant'});
  }
  $('teacher').onclick = () => teacher ? setTeacher(false) : CastleTeacherAccess.unlock(() => setTeacher(true));
  $('teacherReturn').onclick = () => setTeacher(false);
  window.addEventListener('pageshow', refresh);
  refresh();
})();
