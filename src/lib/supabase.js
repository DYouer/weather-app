import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// 检查是否配置了真实的Supabase URL和密钥
let supabase;

if (
	!supabaseUrl ||
	!supabaseAnonKey ||
	supabaseUrl.includes("your-project-ref") ||
	supabaseAnonKey.includes("your-anon-key")
) {
	console.warn(
		"⚠️ Supabase未正确配置。请在.env文件中设置真实的VITE_SUPABASE_URL和VITE_SUPABASE_ANON_KEY"
	);

	// 创建一个模拟的Supabase客户端用于演示
	supabase = {
		auth: {
			getSession: () => Promise.resolve({ data: { session: null } }),
			onAuthStateChange: () => ({
				data: { subscription: { unsubscribe: () => {} } },
			}),
			signInWithPassword: () =>
				Promise.resolve({
					data: null,
					error: {
						message:
							"请先配置Supabase项目。访问 https://supabase.com 创建项目并获取URL和密钥。",
					},
				}),
			signUp: () =>
				Promise.resolve({
					data: null,
					error: {
						message:
							"请先配置Supabase项目。访问 https://supabase.com 创建项目并获取URL和密钥。",
					},
				}),
			signOut: () => Promise.resolve({ error: null }),
		},
	};
} else {
	supabase = createClient(supabaseUrl, supabaseAnonKey);
}

export { supabase };
