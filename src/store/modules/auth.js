export default {
    namespaced: true,
    state: () => ({
        auth: false,
        username: '',
        loading: false,
        error: null
    }),
    mutations: {
        setLoading: (state, val) => state.loading = val,
        setError: (state, msg) => state.error = msg,
        doLogin(state, username) {
            state.auth = true;
            state.username = username;
            state.error = null;
        },
        doLogout(state) {
            state.auth = false;
            state.username = '';
        }
    },
    actions: {
        doLogout({ commit }) {
            commit('doLogout');
        },
        async login({ commit }, { username, password }) {
            commit('setLoading', true);
            commit('setError', null);

            // Simulación según pauta
            return new Promise((resolve, reject) => {
                setTimeout(() => {
                    if (username === 'admin' && password === '123') {
                        commit('doLogin', username);
                        resolve(); // Esto permite el router.push en el componente
                    } else {
                        const msg = "Usuario o clave incorrectos";
                        commit('setError', msg);
                        reject(msg);
                    }
                    commit('setLoading', false);
                }, 1000);
            });
        }
    }
}