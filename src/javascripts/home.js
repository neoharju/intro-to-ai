// The script of the front page (javascripts/home.js): its course map (course-map.js), set up now and again whenever
// the reader comes back to the front page (router.js).
import { definePageScript } from './page';
import mountCourseMap from './course-map';

definePageScript('home', mountCourseMap);
