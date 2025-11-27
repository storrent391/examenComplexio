export class User{
    id!: number;
    name!: string;
    username!: string;
    address!: address;
}
class geo{
    lat!: number;
    lng!: number;
}
class address{
    geo!: geo;
}