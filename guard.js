// Pages cannot set an HTTP frame-ancestors directive. Render only at top level.
if(window.self===window.top)document.documentElement.classList.add('top-level');
