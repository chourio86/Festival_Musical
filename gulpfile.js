
import {
    src,
    dest,
    watch,
    series,
    parallel
} from 'gulp';

import * as dartSass from 'sass';
import gulpSass from 'gulp-sass';

const sass = gulpSass(dartSass);

// Procesar JavaScript
export function js() {
    return src('src/js/app.js')
        .pipe(dest('build/js'));
}

// Compilar Sass
export function css() {
    return src('src/scss/app.scss')
        .pipe(sass().on('error', sass.logError))
        .pipe(dest('build/css'));
}

// Copiar HTML
export function html() {
    return src('*.html')
        .pipe(dest('build'));
}

// Copiar imágenes y otros recursos
export function assets() {
    return src([
        'src/img/**/*',
        'src/images/**/*'
    ], { allowEmpty: true })
        .pipe(dest('build'));
}

// Compilación de producción
export const build = parallel(
    js,
    css,
    html,
    assets
);

// Desarrollo
export function dev() {
    watch('src/scss/**/*.scss', css);
    watch('src/js/**/*.js', js);
}

export default series(build, dev);
