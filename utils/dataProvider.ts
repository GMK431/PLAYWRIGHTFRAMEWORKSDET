import * as fs from 'fs';
import { parse } from 'csv-parse/sync'


export class dataProvider {

    static jsonReader(filePath: string) {

        let data: any = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        return data;

    }


    static csvReader(filePath: string) {

        let data : any = parse(fs.readFileSync(filePath), { columns: true, skip_empty_lines: true });
        return data;

    }
}