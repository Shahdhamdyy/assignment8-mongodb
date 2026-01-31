import { logModel } from '../../database/models/log.model.js';
import { db } from '../../database/connection.js';


// 3. Create a capped collection named “logs” with a size limit of 1MB. (0.5 Grade)
export const createCappedLogsCollection = async () => {
    let createLogsCollection = await db.createCollection("logs", {
        capped: true,
        size: 1048576 //1mb = 1024 * 1024 bytes
    })
    return createLogsCollection;
}

//7. Insert a new log into the logs collection. (0.5 Grade)
export const insertLog = async (logData) => {
    let insertLogResult = await logModel.insertOne(logData);
    return insertLogResult;
}

// 19. Using aggregation functions, Join the books collection with the logs collection. 
// export const aggregate4 = async () => {
//     //ehna ayzen ngm3 kol log maa details ketab yaany kol log feh array b esm book_Details feh data el ktab 
//     let aggregatedLogs = await logModel.aggregate(
//         [
//             { //lookup law ana ayza a join 2 collections sawa
//                 $lookup: {
//                     //from de el collection el tanya el ayza ageb mnha data
//                     from: "books",
//                     //localField da el column el fl log el ha compare beh fl collection tanya
//                     localField: "book_id",
//                     //column el fl book collection el hakren beh el localField
//                     foreignField: "_id",
//                     //el esm btaa3 el array el hayzhr feh data ba3d join
//                     as: "book_details"
//                 }
//             },

//             {
//                 $project: {
//                     _id: 0,
//                     action: 1,
//                     book_details: {
//                         title: "$book_details.title",
//                         author: "$book_details.author",
//                         year: "$book_details.year"
//                     }
//                 }

//             }
//         ]).toArray();
//     return aggregatedLogs;
// }



export const aggregate4 = async () => {
    let aggregatedLogs = await logModel.aggregate([
        {
            //lookup law ana ayza a join 2 collections sawa

            $lookup: {
                //from de el collection el tanya el ayza ageb mnha data
                from: "books",
                //el code el fo2 moshkela en book_id string w _id bta3 book ObjectId fa lazem book_id a7wlo l objectid
                let: { bookId: { $toObjectId: "$book_id" } },
                pipeline: [//pipeline zy filter gowa lookup baaolo lama troouh ll books e3ml kda
                    {
                        $match: {
                            //awel haga haygeb ktab el _id =bookId   
                            //amlna $$bookId ashan howa variable 
                            $expr: { $eq: ["$_id", "$$bookId"] }
                        }
                    },
                    {//ba3d kda de el columns el ayzaha tzhr w kol da haytht f book_details
                        $project: {
                            _id: 0,
                            title: 1,
                            author: 1,
                            year: 1
                        }
                    }
                ],

                as: "book_details"
            }
        },
        {
            $project: {
                _id: 0,
                action: 1,
                book_details: 1
            }
        }
    ]).toArray();

    return aggregatedLogs;
};