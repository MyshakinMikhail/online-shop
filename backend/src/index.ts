import { app } from "./app";
import { connectDB, sequelize } from "./db";
import seeders from "./seeders";

const PORT = process.env.PORT || 3000;

const start = async () => {
	try {
		await connectDB();

		// createDB()
		// clearAndCreateDB();

		// !!! не всю работу с моделями я вынес в сервисы, для экономии времени
		// model -> service -> controller -> router ( архитектура слоев бэка )

		await sequelize.sync({ alter: true });
		// await seeders.reseed(); // - перезагрузка моковых данные

		await seeders.seedTesting(); // - создание моковых данных
		// await seeders.clearAllData(); // - удаление моковых данных

		app.listen(PORT, () => {
			console.log(`🚀 Server is running on port ${PORT}`);
		});
	} catch (error) {
		console.error("❌ Error starting server:", error);
	}
};

start().catch(console.error);
