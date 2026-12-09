/* Classroom deterrent only. All files on public GitHub Pages remain public. */
const CastleTeacherAccess = (() => {
    const password = 'redbot23';
    function unlock(onSuccess) {
        if (document.querySelector('.teacher-access-dialog')) return;
        const dialog = document.createElement('dialog');
        dialog.className = 'teacher-access-dialog';
        dialog.setAttribute('aria-labelledby','teacher-access-title');
        dialog.innerHTML = `<form>
            <h2 id="teacher-access-title">Teacher Access</h2>
            <label>Teacher password<input type="password" autocomplete="off" required></label>
            <p role="status" aria-live="polite"></p>
            <div class="controls"><button type="submit">Unlock</button><button type="button" class="outline">Cancel</button></div>
        </form>`;
        const form = dialog.querySelector('form');
        const input = dialog.querySelector('input');
        const status = dialog.querySelector('[role=status]');
        dialog.querySelector('button[type=button]').onclick = () => dialog.close();
        dialog.addEventListener('close', () => dialog.remove(), {once:true});
        form.addEventListener('submit', event => {
            event.preventDefault();
            if (input.value !== password) {
                status.textContent = 'Incorrect password.';
                input.value = '';
                input.focus();
                return;
            }
            dialog.close();
            onSuccess();
        });
        document.body.append(dialog);
        dialog.showModal();
        input.focus();
    }
    return {unlock};
})();
