import { useEffect, useState } from 'react';

const ROLES = ['Full Stack Developer', 'Software Tester'];

// Same typing / deleting timings as the original script
export default function Typewriter() {
  const [text, setText] = useState('');

  useEffect(() => {
    let part = 0;
    let current = '';
    let isDeleting = false;
    let timer;

    function typeEffect() {
      const role = ROLES[part];
      current = isDeleting ? role.substring(0, current.length - 1) : role.substring(0, current.length + 1);
      setText(current);

      let delay = isDeleting ? 50 : 100;
      if (!isDeleting && current === role) {
        delay = 1500;
        isDeleting = true;
      } else if (isDeleting && current === '') {
        isDeleting = false;
        part = (part + 1) % ROLES.length;
        delay = 500;
      }
      timer = setTimeout(typeEffect, delay);
    }
    typeEffect();

    return () => clearTimeout(timer);
  }, []);

  return (
    <span id="typewriter" className="text-primary">
      {text}
    </span>
  );
}
