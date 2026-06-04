import {view} from '../fuseo/view.js';

class Fulfiliprep {
    static async home(req, context) {
        view('home' , {title: 'Amazon Prep Center Software'}, context);
    }
    static async dashboard(req, context) {
        view('dash' , {title: 'Dashboard'}, context);
    }
}

export default Fulfiliprep;